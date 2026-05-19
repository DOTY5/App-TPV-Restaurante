package com.tpvrestaurante.tpv;

import javafx.application.Application;
import javafx.application.Platform;
import javafx.concurrent.Worker;
import javafx.scene.Scene;
import javafx.scene.input.KeyCode;
import javafx.scene.input.KeyEvent;
import javafx.scene.web.WebEngine;
import javafx.scene.web.WebView;
import javafx.stage.Stage;
import netscape.javascript.JSObject;

import org.springframework.boot.builder.SpringApplicationBuilder;
import org.springframework.context.ConfigurableApplicationContext;

import com.tpvrestaurante.tpv.common.util.PrintService;

public class JavaFXApplication extends Application {

    private ConfigurableApplicationContext context;
    private final PrintService printService = new PrintService();
    private JavaFXBridge javaFXBridge; 

    @Override
    public void init() {
        this.context = new SpringApplicationBuilder(TpvApplication.class).run();

        try {
            Thread.sleep(1500);
        } catch (InterruptedException e) {
        }
    }

    @Override
    public void start(Stage primaryStage) {
        String port = context.getEnvironment().getProperty("local.server.port");
        WebView webView = new WebView();
        WebEngine engine = webView.getEngine();

        this.javaFXBridge = new JavaFXBridge(port);

        webView.setFocusTraversable(true);

        webView.addEventFilter(KeyEvent.KEY_PRESSED, event -> {
            String tecla = "";
    
            if (event.getCode() == KeyCode.BACK_SPACE) {
                Object result = engine.executeScript(
                    "document.activeElement.tagName == 'INPUT' || document.activeElement.tagName == 'TEXTAREA'"
                );
                
                if (result instanceof Boolean && (Boolean) result) { } 
                else { event.consume(); }
            } else if (event.getCode() == KeyCode.ESCAPE) {
                tecla = "Escape";
                event.consume();
            } else if (event.getCode() == KeyCode.ENTER) {
                tecla = "Enter";
                event.consume();
            } else if (event.getCode().isDigitKey()) {
                tecla = event.getText();
                event.consume();
            }

            if (!tecla.isEmpty()) {
                String script = String.format("window.dispatchEvent(new KeyboardEvent('keydown', {key: '%s', bubbles: true}));", tecla);
                engine.executeScript(script);
            }
        });

        engine.getLoadWorker().stateProperty().addListener((obs, oldState, newState) -> {
            if (newState == Worker.State.SUCCEEDED) {
                JSObject window = (JSObject) engine.executeScript("window");
                window.setMember("AppPrinter", printService);
                window.setMember("JavaFXBridge", this.javaFXBridge); 
            }
        });

        engine.locationProperty().addListener((obs, oldLoc, newLoc) -> {
            Platform.runLater(() -> {
                try {
                    JSObject window = (JSObject) engine.executeScript("window");
                    window.setMember("AppPrinter", printService);
                    window.setMember("JavaFXBridge", this.javaFXBridge); 
                } catch (Exception e) {  }
            });
        });

        engine.load("http://localhost:" + port);
        primaryStage.setScene(new Scene(webView, 1400, 800));
        primaryStage.setMaximized(true);
        primaryStage.setTitle("Sistema TPV - Puerto: " + port);
        primaryStage.show();

        Platform.runLater(() -> webView.requestFocus());
    }

    @Override
    public void stop() {
        try {
            if (context != null) {
                context.close(); 
            }
        } catch (Exception e) {
        } finally {
            Platform.exit();
            ProcessHandle.current().destroyForcibly();
        }
    }

    public class JavaFXBridge {
        private final String port;
        public JavaFXBridge(String port) { this.port = port; }

        public void abrirVentanaBackend(String endpoint) {
            Platform.runLater(() -> {
                Stage stage = new Stage();
                WebView webView = new WebView();
                
                String urlCompleta = "http://localhost:" + port + endpoint;
                webView.getEngine().load(urlCompleta);
                
                stage.setScene(new Scene(webView, 1200, 800));
                
                if (endpoint.contains("docs")) stage.setTitle("Documentación API - Swagger UI");
                else if (endpoint.contains("h2")) stage.setTitle("Consola de Base de Datos - H2");
                else stage.setTitle("Servicio Backend: " + endpoint);
                
                webView.addEventFilter(KeyEvent.KEY_PRESSED, event -> {
                    if (event.getCode() == KeyCode.ESCAPE) {
                        event.consume();
                        stage.close();
                    }
                });
                
                stage.show();
            });
        }
    }
}
