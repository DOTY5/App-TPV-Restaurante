import { ScrollingModule } from '@angular/cdk/scrolling';
import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { VentaService } from '../venta-service';
import { VentaDto } from '../venta-dto';
import { SelectorFechas } from '../../../components/selector-fechas/selector-fechas';
import { ActivatedRoute, Router } from '@angular/router';
import { TicketService } from '../../../components/ticket/ticket-service';

@Component({
  selector: 'app-anio',
  standalone: true,
  imports: [CommonModule, ScrollingModule, SelectorFechas],
  templateUrl: './anio.html',
  styleUrl: './anio.css',
})
export class Anio implements OnInit {
  public ventaService = inject(VentaService);
  public ticketService = inject(TicketService);

  private router = inject(Router);
  private route = inject(ActivatedRoute);

  indiceSeleccionado: number | null = null;

  ngOnInit() {
    this.filtrarEsteAnio;
  }

  manejarClic(resumen: any, index: number) {
    if (this.indiceSeleccionado === index) this.irADetalleMes(resumen);
    else this.indiceSeleccionado = index;
  }

  irADetalleMes(resumen: any) {
    this.router.navigate(['../mes'], {
      relativeTo: this.route,
      queryParams: {
        mes: resumen.mesNum,
        anio: resumen.anio,
      },
    });
  }

  private agruparVentasManual(ventas: VentaDto[]): any[] {
    const mapa = new Map<number, any>();
    const formateador = new Intl.DateTimeFormat('es-ES', { month: 'long' });

    ventas.forEach((v) => {
      if (!v.fechaEmision) return;

      if (v.estado && v.estado !== 'PAGADA') return;

      const fechaObj = new Date(v.fechaEmision);
      const anio = fechaObj.getFullYear();
      const mesIndex = fechaObj.getMonth() + 1;

      let item = mapa.get(mesIndex);
      if (!item) {
        const nombreMes = formateador.format(new Date(anio, mesIndex - 1, 1));
        item = {
          anio: anio,
          mes: nombreMes.charAt(0).toUpperCase() + nombreMes.slice(1),
          mesNum: mesIndex,
          totalEfectivo: 0,
          totalTarjeta: 0,
          totalOtro: 0,
          totalPagado: 0,
          totalBruto: 0,
          cantidadTickets: 0,
        };
        mapa.set(mesIndex, item);
      }
      item.totalEfectivo += v.pagoEfectivo ?? 0;
      item.totalTarjeta += v.pagoTarjeta ?? 0;
      item.totalOtro += v.pagoOtro ?? 0;
      item.totalPagado += v.montoTotalPagado ?? 0;
      item.totalBruto += v.montoTotalBruto ?? 0;

      item.cantidadTickets++;
    });
    return Array.from(mapa.values()).sort((a, b) => a.mesNum - b.mesNum);
  }

  private procesarVentas(data: any[]): any[] {
    const fmt = new Intl.DateTimeFormat('es-ES', { month: 'long' });

    return data.map((reg) => ({
      ...reg,
      mes: fmt.format(new Date(reg.anio, reg.mesNum - 1)).replace(/^\w/, (c) => c.toUpperCase()),
      cantidadTickets: reg.cantidadTickets ?? 0,
      totalPagado: reg.totalPagado ?? 0,
      totalBruto: reg.totalBruto ?? 0,
    }));
  }

  manejarCambioFecha(event: { anio: number }) {
    const fechaInicio = `${event.anio}-01-01`;
    this.ventaService.filtrarPorAnio(fechaInicio).subscribe((data) => {
      this.ventaService.datos.set(this.agruparVentasManual(data));
    });
  }

  filtrarEsteAnio(selector: any) {
    selector.resetHoy();

    const anioActual = new Date().getFullYear();
    const fechaInicio = `${anioActual}-01-01`;

    this.ventaService.filtrarPorAnio(fechaInicio).subscribe((data) => {
      this.ventaService.datos.set(this.agruparVentasManual(data));
    });
  }

  cargarHistorial() {
    this.ventaService.getHistorialAgrupado().subscribe((data) => {
      this.ventaService.datos.set(this.procesarVentas(data));
    });
  }

  imprimir() {
    const datos = this.ventaService.datos();
    if (!datos || datos.length === 0) return;

    const ancho = 48;
    let t = '';

    const centro = (txt: string) => {
      const texto = txt || '';
      return texto.padStart((ancho + texto.length) / 2).padEnd(ancho);
    };

    t += '>>>RESUMEN DE VENTAS\n\n';
    t += centro(`Generado el: ${new Date().toLocaleString('es-ES')}`) + '\n';
    t += '='.repeat(ancho) + '\n';

    t += 'MES   TKS  EFECTIVO   TARJETA   OTROS      TOTAL\n';

    let anioActual: string | null = null;

    datos.forEach((resumen: any) => {
      if (resumen.anio && resumen.anio !== anioActual) {
        anioActual = resumen.anio;
        t += centro('-'.repeat(21) + ` ${anioActual} ` + '-'.repeat(21)) + '\n';
      } else if (resumen.anio == null) t += '-'.repeat(ancho) + '\n';

      const mesAnio = `${resumen.mes.substring(0, 3)}`;
      const tkts = `${resumen.cantidadTickets}`;
      t += mesAnio + tkts.padStart(6);

      const efe = resumen.totalEfectivo.toFixed(2).padStart(10);
      const tar = resumen.totalTarjeta.toFixed(2).padStart(9);
      const otr = resumen.totalOtro.toFixed(2).padStart(7);
      const tot = resumen.totalPagado.toFixed(2).padStart(10);

      t += `${efe} ${tar} ${otr} ${tot}\n`;
    });

    t += '='.repeat(ancho) + '\n';
    const granTotal = datos.reduce((acc: number, r: any) => acc + r.totalPagado, 0);
    t += `>>>TOTAL: ${granTotal.toFixed(2)}€\n\n`;
    t += centro('*** FIN DEL REPORTE ***') + '\n';

    if ((window as any).AppPrinter) (window as any).AppPrinter.imprimirTicket(t);
    else console.log(t);
  }
}
