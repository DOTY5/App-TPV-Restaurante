package com.tpvrestaurante.tpv;

import javafx.application.Application;
import javafx.application.Platform;
import javafx.concurrent.Worker;
import javafx.scene.Scene;
import javafx.scene.web.WebEngine;
import javafx.scene.web.WebView;
import javafx.stage.Stage;
import org.springframework.boot.builder.SpringApplicationBuilder;
import org.springframework.context.ConfigurableApplicationContext;

public class JavaFXApplication extends Application {

    private ConfigurableApplicationContext context;

    @Override
    public void init() {
        this.context = new SpringApplicationBuilder(TpvApplication.class).run();
    }

    @Override
    public void start(Stage primaryStage) {
        String port = context.getEnvironment().getProperty("local.server.port");
        WebView webView = new WebView();
        WebEngine engine = webView.getEngine();

        engine.getLoadWorker().stateProperty().addListener((obs, oldState, newState) -> {
            if (newState == Worker.State.SUCCEEDED) {
                engine.executeScript("window.SERVER_PORT = '" + port + "';");
            }
        });

        engine.load("http://localhost:" + port);
        primaryStage.setScene(new Scene(webView, 1024, 768));
        primaryStage.setTitle("Sistema TPV - Puerto: " + port);
        primaryStage.show();
    }

    @Override
    public void stop() {
        context.close();
        Platform.exit();
    }
}
