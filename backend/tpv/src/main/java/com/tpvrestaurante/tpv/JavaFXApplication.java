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

    @Override
    public void init() {
        this.context = new SpringApplicationBuilder(TpvApplication.class).run();
    }

    @Override
    public void start(Stage primaryStage) {
        String port = context.getEnvironment().getProperty("local.server.port");
        WebView webView = new WebView();
        WebEngine engine = webView.getEngine();

        webView.setFocusTraversable(true);

        webView.addEventFilter(KeyEvent.KEY_PRESSED, event -> {
            String tecla = "";
    
            if (event.getCode() == KeyCode.BACK_SPACE) {
                Object result = engine.executeScript(
                    "document.activeElement.tagName == 'INPUT' || document.activeElement.tagName == 'TEXTAREA'"
                );
                
                if (result instanceof Boolean && (Boolean) result) {
                    
                } else {
                    event.consume();
                }
            } else if (event.getCode() == KeyCode.ESCAPE) {
                tecla = "Escape";
                event.consume();
            } else if (event.getCode() == KeyCode.ENTER) {
                tecla = "Enter";
                event.consume();
            } else if (event.getCode().isDigitKey()) {
                tecla = event.getText();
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
                System.out.println(">>> AppPrinter inyectado");
            }
        });

        engine.locationProperty().addListener((obs, oldLoc, newLoc) -> {
            Platform.runLater(() -> {
                try {
                    JSObject window = (JSObject) engine.executeScript("window");
                    window.setMember("AppPrinter", printService);
                } catch (Exception e) {  }
            });
        });

        engine.load("http://localhost:" + port);
        primaryStage.setScene(new Scene(webView, 1024, 768));
        primaryStage.setMaximized(true);
        primaryStage.setTitle("Sistema TPV - Puerto: " + port);
        primaryStage.show();

        Platform.runLater(() -> webView.requestFocus());
    }

    @Override
    public void stop() {
        context.close();
        Platform.exit();
    }
}
