import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../../services/api-service';
import { TicketDto } from './ticket-dto';

@Injectable({
  providedIn: 'root',
})
export class TicketService {
  private api = inject(ApiService);
  private readonly ANCHO = 48;

  getTicket(nTicket: string): Observable<TicketDto> {
    return this.api.get<TicketDto>(`tickets/${nTicket}`);
  }

  getTicketByPedidoId(pedidoId: number): Observable<TicketDto> {
    return this.api.get<TicketDto>(`tickets/pedido/${pedidoId}`);
  }

  imprimirTicket(nTicket: string): Observable<void> {
    return this.api.post<void>(`tickets/${nTicket}/imprimir`, {});
  }

  generarTextoTicket(tData: TicketDto): string {
    const ancho = this.ANCHO;
    let t = '';

    const centro = (txt: string) => {
      const texto = txt || '';
      return texto.padStart((ancho + texto.length) / 2).padEnd(ancho);
    };

    t += '>>>' + tData.data.nombre.toUpperCase() + '\n\n';
    t += centro('NIF/CIF: ' + tData.data.nif) + '\n';
    t += centro(tData.data.direccion) + '\n';
    t += centro(`Tel: ${tData.data.telefono}`) + '\n\n';
    t += '='.repeat(ancho) + '\n';

    if (tData.data.tipoServicio != 'DOMICILIO') t += `${tData.data.tipoServicio} `;
    else t += 'TELF: ';
    t += `${tData.data.referenciaId}\n`;

    const lugar = tData.data.lugarDetalle || '';
    const nota = tData.data.notaServicio || '';
    const nombreCliente = tData.data.nombreRecoger || '';

    const ajustarTexto = (prefijo: string, textoCompleto: string, anchoMax: number): string => {
      const palabras = textoCompleto.split(' ');
      let resultado = '';
      let lineaActual = prefijo;

      palabras.forEach((palabra) => {
        if ((lineaActual + ' ' + palabra).length > anchoMax) {
          resultado += lineaActual.trimEnd() + '\n';
          lineaActual = ' '.repeat(prefijo.length) + palabra;
        } else {
          lineaActual +=
            (lineaActual === prefijo || lineaActual === ' '.repeat(prefijo.length) ? '' : ' ') +
            palabra;
        }
      });

      if (lineaActual.trim()) resultado += lineaActual.trimEnd() + '\n';

      return resultado;
    };

    if (tData.data.tipoServicio === 'DOMICILIO') {
      if (lugar) t += ajustarTexto('', lugar, ancho);
      if (nota) t += ajustarTexto('NOTA: ', nota, ancho);
    }

    let infoIzquierda = '';
    if (tData.data.tipoServicio === 'MESA')
      infoIzquierda = tData.data.nPersonas ? `PERS: ${tData.data.nPersonas}` : 'PERS: 1';
    else if (tData.data.tipoServicio === 'RECOGER' && nombreCliente)
      infoIzquierda = `CLIENTE: ${nombreCliente.substring(0, 15)}`;

    const fechaStr = new Date(tData.data.fecha).toLocaleString('es-ES');

    t += infoIzquierda + fechaStr.padStart(ancho - infoIzquierda.length) + '\n';
    t += '-'.repeat(ancho) + '\n';

    t += 'CANT  PRECIO  CONCEPTO                      SUMA\n';
    t += '-'.repeat(ancho) + '\n';

    tData.detalles.forEach((item) => {
      const cant = item.ud.toString().padStart(4);
      const precio = item.precio.toFixed(2).padStart(7);
      const suma = (item.suma.toFixed(2) + '€').padStart(9);
      const concepto = item.concepto.substring(0, 24).padEnd(24);

      t += `${cant} ${precio}  ${concepto} ${suma}\n`;
    });

    t += '-'.repeat(ancho) + '\n';

    const baseLabel = 'BASE:';
    const baseVal = tData.data.base.toFixed(2) + '€';
    t += baseLabel.padStart(18) + baseVal.padStart(16) + '\n';

    const ivaLabel = `IVA ${tData.data.iva}%:`;
    const ivaVal = tData.data.cuota.toFixed(2) + '€';
    t += ivaLabel.padStart(18) + ivaVal.padStart(16) + '\n';

    t += '\n';
    const totalLine = `TOTAL: ${tData.data.total.toFixed(2)}€`;
    t += '>>>' + totalLine.padStart(ancho - 3) + '\n\n';

    t += centro('IVA INCLUIDO') + '\n';
    t += centro('*** GRACIAS POR SU VISITA ***') + '\n\n';

    const nTicketStr = `${tData.data.nTicket} --`;
    t += '-- FACTURA SIMPLIFICADA:' + nTicketStr.padStart(ancho - 24);

    return t;
  }
}
