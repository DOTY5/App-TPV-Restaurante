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

    // CÓDIGO POSTAL Y CIUDAD
    //const cpCiudad = `${tData.data.cp || ''} ${tData.data.ciudad || ''}`.trim();
    //if (cpCiudad) t += centro(cpCiudad) + '\n';

    t += centro(`Tel: ${tData.data.telefono}`) + '\n\n';
    t += '='.repeat(ancho) + '\n';

    t += centro('FACTURA SIMPLIFICADA') + '\n\n';
    t += `REF: ${tData.data.referenciaId}\n`;

    const nTicketStr = `TICKET N: ${tData.data.nTicket}`;
    const personas = tData.data.nPersonas ? `PERS: ${tData.data.nPersonas}` : '';
    t += nTicketStr + personas.padStart(ancho - nTicketStr.length) + '\n';

    const fechaStr = new Date(tData.data.fecha).toLocaleString('es-ES');
    t += fechaStr.padStart(ancho) + '\n';
    t += '-'.repeat(ancho) + '\n';

    t += 'CANT  PRECIO   CONCEPTO                     SUMA\n';
    t += '-'.repeat(ancho) + '\n';

    tData.detalles.forEach((item) => {
      const cant = item.ud.toString().padStart(4);
      const precio = item.precio.toFixed(2).padStart(7);
      const suma = (item.suma.toFixed(2) + '€').padStart(12);

      const concepto = item.concepto.substring(0, 21).padEnd(22);

      t += `${cant} ${precio} ${concepto} ${suma}\n`;
    });

    t += '-'.repeat(ancho) + '\n';

    const baseLabel = 'BASE:';
    const baseVal = tData.data.base.toFixed(2) + '€';
    t += baseLabel + baseVal.padStart(ancho - baseLabel.length) + '\n';

    const ivaLabel = `IVA ${tData.data.iva}%:`;
    const ivaVal = tData.data.cuota.toFixed(2) + '€';
    t += ivaLabel + ivaVal.padStart(ancho - ivaLabel.length) + '\n';

    t += '\n';
    const totalLine = `TOTAL: ${tData.data.total.toFixed(2)}€`;
    t += '>>>' + totalLine.padStart(ancho - 3) + '\n\n';

    t += centro('IVA INCLUIDO') + '\n';
    t += centro('*** GRACIAS POR SU VISITA ***') + '\n';

    return t;
  }
}
