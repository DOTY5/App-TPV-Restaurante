package com.tpvrestaurante.tpv;

import javafx.application.Application;
import javafx.application.Platform;
import javafx.scene.Scene;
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
        
        String url = "http://localhost:" + port;

        WebView webView = new WebView();
        webView.getEngine().load(url);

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
