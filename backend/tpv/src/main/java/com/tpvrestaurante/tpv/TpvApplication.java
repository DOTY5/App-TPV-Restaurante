package com.tpvrestaurante.tpv;

import org.springframework.boot.autoconfigure.SpringBootApplication;

import javafx.application.Application;

@SpringBootApplication
public class TpvApplication {

	public static void main(String[] args) {
		System.setProperty("javafx.preloader", "com.tpvrestaurante.tpv.TpvPreloader");
		Application.launch(JavaFXApplication.class, args);
	}

}
