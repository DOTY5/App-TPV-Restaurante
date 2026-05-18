import { Component, inject, OnInit } from '@angular/core';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { VentaDto } from '../venta-dto';
import { CommonModule } from '@angular/common';
import { VentaService } from '../venta-service';
import { SelectorFechas } from '../../../components/selector-fechas/selector-fechas';
import { ActivatedRoute } from '@angular/router';
import { Dialog } from '@angular/cdk/dialog';
import { Ticket } from '../../../components/ticket/ticket';

@Component({
  selector: 'app-dia',
  imports: [ScrollingModule, CommonModule, SelectorFechas],
  templateUrl: './dia.html',
  styleUrl: './dia.css',
})
export class Dia implements OnInit {
  public service = inject(VentaService);
  private dialog = inject(Dialog);

  private route = inject(ActivatedRoute);

  public anioUrl = new Date().getFullYear();
  public mesUrl = String(new Date().getMonth() + 1).padStart(2, '0');
  public diaUrl = new Date().getDate();

  indiceSeleccionado: number | null = null;

  ngOnInit() {
    const params = this.route.snapshot.queryParams;
    if (params['anio'] && params['mes'] && params['dia']) {
      this.anioUrl = Number(params['anio']);
      this.mesUrl = params['mes'].toString().padStart(2, '0');
      this.diaUrl = Number(params['dia']);

      this.manejarCambioFecha({
        anio: this.anioUrl,
        mes: this.mesUrl,
        dia: this.diaUrl,
      });
    }
  }

  manejarCambioFecha(event: { anio: number; mes: string; dia: number }) {
    const fecha = `${event.anio}-${event.mes}-${String(event.dia).padStart(2, '0')}`;
    this.service.filtrarPorFecha(fecha)?.subscribe((data) => {
      this.service.datos.set(data);
    });
  }

  filtrarHoy(selector: any): void {
    selector.resetHoy();

    this.service.getDia().subscribe((data) => {
      this.service.datos.set(data);
    });
  }

  getEtiqueta(venta: VentaDto): string {
    const tipo = venta.tipoServicio;

    if (!tipo) return 'Venta Directa';

    if (tipo === 'DOMICILIO') {
      const telf = venta.referenciaId?.toString() || '';
      return `${telf.substring(0, 3)} ${telf.substring(3, 6)} ${telf.substring(6, 9)}`.trim();
    }

    const formato = tipo.charAt(0).toUpperCase() + tipo.substring(1).toLowerCase();
    return `${formato} ${venta.referenciaId ?? ''}`;
  }

  manejarClic(venta: VentaDto, index: number) {
    if (this.indiceSeleccionado === index) this.abrirDetalle(venta);
    else this.indiceSeleccionado = index;
  }

  abrirDetalle(venta: VentaDto) {
    const ticketsAbiertos = document.querySelectorAll('.cdk-overlay-pane').length;
    const offsetPx = ticketsAbiertos * 30;

    const dialogRef = this.dialog.open(Ticket, {
      data: {
        pedidoId: venta.pedidoId || venta.id,
        nTicket: venta.nTicket,
        total: venta.montoTotalBruto,
        fecha: venta.fechaEmision,
        referenciaId: venta.referenciaId,
        nPersonas: (venta as any).nPersonas,
        estado: venta.estado,
      },
      hasBackdrop: false,
    });

    setTimeout(() => {
      const paneles = document.querySelectorAll('.cdk-overlay-pane');
      if (paneles.length > 0) {
        const ultimoPanel = paneles[paneles.length - 1] as HTMLElement;

        ultimoPanel.style.position = 'absolute';
        ultimoPanel.style.top = `${100 + offsetPx}px`;
        ultimoPanel.style.left = `${window.innerWidth / 2 - 200 + offsetPx}px`;
      }
    }, 0);
  }

  imprimir() {
    const datos = this.service.datos();
    if (!datos || datos.length === 0) return;

    const ancho = 48;
    let t = '';

    const centro = (txt: string) => {
      const texto = txt || '';
      if (texto.length >= ancho) return texto.substring(0, ancho);
      const espaciosFaltantes = ancho - texto.length;
      const mitad = Math.floor(espaciosFaltantes / 2);
      return ' '.repeat(mitad) + texto + ' '.repeat(espaciosFaltantes - mitad);
    };

    const primerRegistro = datos[0];
    const fechaDia = new Date(primerRegistro.fechaEmision).toLocaleDateString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });

    t += `>>>RESUMEN DIARIO: ${fechaDia}\n\n`;
    t += centro(`Generado el: ${new Date().toLocaleString('es-ES')}`) + '\n';
    t += '='.repeat(ancho) + '\n';

    t += 'REF         HORA   EFECT   TARJE   OTROS   TOTAL\n';
    t += '-'.repeat(ancho) + '\n';

    datos.forEach((venta: any) => {
      const hora = new Date(venta.fechaEmision).toLocaleTimeString('es-ES', {
        hour: '2-digit',
        minute: '2-digit',
      });

      let ticket = '';

      if (venta.tipoServicio !== 'DOMICILIO' && venta.tipoServicio)
        ticket += `${venta.tipoServicio.substring(0, 4)} `;
      ticket += (venta.referenciaId ?? '').toString().substring(0, 9);

      const referencia = ticket.padEnd(9);

      const horas = `${hora}`.padStart(6);

      const efe = (venta.pagoEfectivo ?? 0).toFixed(2).padStart(7);
      const tar = (venta.pagoTarjeta ?? 0).toFixed(2).padStart(7);
      const otr = (venta.pagoOtro ?? 0).toFixed(2).padStart(7);
      const tot = (venta.montoTotalBruto ?? 0).toFixed(2).padStart(7);

      t += `${referencia} ${horas} ${efe} ${tar} ${otr} ${tot}\n`;
    });

    const totalEfe = datos.reduce((acc: number, v: any) => acc + (v.pagoEfectivo ?? 0), 0);
    const totalTar = datos.reduce((acc: number, v: any) => acc + (v.pagoTarjeta ?? 0), 0);
    const totalOtr = datos.reduce((acc: number, v: any) => acc + (v.pagoOtro ?? 0), 0);
    const totalCaja = datos.reduce((acc: number, v: any) => acc + (v.montoTotalBruto ?? 0), 0);

    t += '='.repeat(ancho) + '\n';
    t += 'RESUMEN TOTAL ACUMULADO:\n';
    t += `  EFECTIVO:${totalEfe.toFixed(2).padStart(ancho - 12)}€\n`;
    t += `  TARJETA :${totalTar.toFixed(2).padStart(ancho - 12)}€\n`;
    if (totalOtr > 0) t += ` OTROS   :${totalOtr.toFixed(2).padStart(ancho - 11)}€\n`;
    t += '-'.repeat(ancho) + '\n';
    t += `>>>TOTAL RECAUDADO:${totalCaja.toFixed(2).padStart(ancho - 20)}€\n\n`;
    t += centro('*** FIN DEL REPORTE DIARIO ***') + '\n';

    if ((window as any).AppPrinter) (window as any).AppPrinter.imprimirTicket(t);
    else console.log(t);
  }
}
