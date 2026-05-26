const { app } = require("electron");
const { spawn } = require("child_process");
const path = require("path");
let javaFXProcess = null;

app.whenReady().then(() => {
  const rootPath = app.isPackaged ? process.resourcesPath : __dirname;

  const jarPath = app.isPackaged
    ? path.join(rootPath, "tpv-0.9.0-SNAPSHOT.jar")
    : path.join(rootPath, "app-core", "tpv-0.9.0-SNAPSHOT.jar");

  const javaExeNativo = app.isPackaged
    ? path.join(rootPath, "jdk-21", "bin", "java.exe")
    : "C:\\Program Files\\Java\\jdk-21\\bin\\java.exe";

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

  javaFXProcess.stderr.on("data", (data) => {
    console.error(`[JavaFX Error]: ${data}`);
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
