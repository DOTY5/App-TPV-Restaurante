package com.tpvrestaurante.tpv;

import javafx.application.Preloader;
import javafx.geometry.Pos;
import javafx.scene.Scene;
import javafx.scene.control.Label;
import javafx.scene.control.ProgressIndicator;
import javafx.scene.layout.VBox;
import javafx.scene.text.Font;
import javafx.stage.Stage;
import javafx.stage.StageStyle;

public class TpvPreloader extends Preloader {

    private Stage preloaderStage;

    @Override
    public void start(Stage primaryStage) throws Exception {
        this.preloaderStage = primaryStage;

        Label label = new Label("Cargando Sistema TPV...");
        label.setFont(new Font("Arial", 18));
        
        ProgressIndicator progressIndicator = new ProgressIndicator();
        
        VBox root = new VBox(20, progressIndicator, label);
        root.setAlignment(Pos.CENTER);
        root.setStyle("-fx-background-color: #f3f3f3; -fx-padding: 30;");

        primaryStage.initStyle(StageStyle.UNDECORATED);
        primaryStage.setScene(new Scene(root, 400, 250));
        primaryStage.show();
    }

    @Override
    public void handleStateChangeNotification(StateChangeNotification info) {
        if (info.getType() == StateChangeNotification.Type.BEFORE_START) {
            if (preloaderStage != null) {
                preloaderStage.hide();
            }
        }
    }
}
