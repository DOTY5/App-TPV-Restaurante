import { ScrollingModule } from '@angular/cdk/scrolling';
import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { VentaService } from '../venta-service';
import { VentaDto } from '../venta-dto';
import { SelectorFechas } from '../../../components/selector-fechas/selector-fechas';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-anio',
  standalone: true,
  imports: [CommonModule, ScrollingModule, SelectorFechas],
  templateUrl: './anio.html',
  styleUrl: './anio.css',
})
export class Anio implements OnInit {
  public service = inject(VentaService);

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
    return Array.from(mapa.values()).sort((a, b) => b.mesNum - a.mesNum);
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
    this.service.filtrarPorAnio(fechaInicio).subscribe((data) => {
      this.service.datos.set(this.agruparVentasManual(data));
    });
  }

  filtrarEsteAnio(selector: any) {
    selector.resetHoy();

    const anioActual = new Date().getFullYear();
    const fechaInicio = `${anioActual}-01-01`;

    this.service.filtrarPorAnio(fechaInicio).subscribe((data) => {
      this.service.datos.set(this.agruparVentasManual(data));
    });
  }

  cargarHistorial() {
    this.service.getHistorialAgrupado().subscribe((data) => {
      this.service.datos.set(this.procesarVentas(data));
    });
  }
}
