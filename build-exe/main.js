const { app } = require("electron");
const { spawn } = require("child_process");
const path = require("path");
let javaFXProcess = null;

app.whenReady().then(() => {
  const rootPath = app.isPackaged
    ? path.join(process.resourcesPath, "app")
    : __dirname;

  const jarPath = path.join(rootPath, "app-core", "tpv-0.9.0-SNAPSHOT.jar");

  const javaExeNativo = "C:\\Program Files\\Java\\jdk-21\\bin\\java.exe";

  const argumentos = [
    "-Djava.net.preferIPv4Stack=true",
    "-Dprism.order=sw",
    "-Dprism.vsync=false",
    "-Djava.awt.headless=false",
    "-Djavafx.preloader=com.tpvrestaurante.tpv.TpvPreloader",
    "-Xms256m",
    "-Xmx768m",
    "-jar",
    jarPath,
  ];

  javaFXProcess = spawn(javaExeNativo, argumentos, {
    cwd: path.dirname(jarPath),
    env: { ...process.env, JAVA_AWT_HEADLESS: "false" },
  });

  javaFXProcess.on("close", () => {
    app.quit();
  });
});

app.on("window-all-closed", () => {
  if (javaFXProcess) javaFXProcess.kill();
  app.quit();
});

app.on("will-quit", () => {
  if (javaFXProcess) javaFXProcess.kill();
});
