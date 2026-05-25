package com.tpvrestaurante.tpv.common.util;

import com.github.anastaciocintra.escpos.EscPos;/* 
import com.github.anastaciocintra.escpos.EscPosConst;
import com.github.anastaciocintra.escpos.Style;*/
import java.io.OutputStream;
import java.net.Socket;

public class PrintService {

    public void imprimirTicket(String cuerpoTicket) {
        Thread thread = new Thread(() -> {
            try (Socket socket = new Socket()) {
                String host = "192.168.0.200";
                int port = 9100;
                
                socket.connect(new java.net.InetSocketAddress(host, port), 3000);
                OutputStream out = socket.getOutputStream();
                EscPos escpos = new EscPos(out);
                
                out.write(new byte[]{0x1B, 0x40}); 
                out.write(new byte[]{0x1B, 0x74, 19}); 

                /*Style normal = new Style().setFontName(Style.FontName.Font_A_Default);
                Style grande = new Style()
                        .setFontSize(Style.FontSize._2, Style.FontSize._2)
                        .setBold(true)
                        .setJustification(EscPosConst.Justification.Center);*/

                String[] lineas = cuerpoTicket.split("\n");
                for (String linea : lineas) {
                    if (linea.startsWith(">>>")) {
                        String textoTotal = linea.replace(">>>", "");
                        
                        out.write(new byte[]{0x1D, 0x21, 0x11});
                        out.write(textoTotal.getBytes("Cp858"));
                        out.write(new byte[]{0x1D, 0x21, 0x00});
                        out.write("\n".getBytes());
                    } else {
                        out.write(linea.getBytes("Cp858"));
                        out.write("\n".getBytes());
                    }
                }

                escpos.feed(5).cut(EscPos.CutMode.FULL);
                escpos.close();
            } catch (Exception e) {
                System.err.println("Error de impresión: " + e.getMessage());
            }
        });

        thread.setDaemon(true);
        thread.start();
    }
}
