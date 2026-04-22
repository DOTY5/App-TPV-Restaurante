import { ScrollingModule } from '@angular/cdk/scrolling';
import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { VentaService } from '../venta-service';
import { ResumenVentaDto, VentaDto } from '../ventaDto';
import { SelectorFechas } from '../../../components/selector-fechas/selector-fechas';

@Component({
  selector: 'app-mes',
  imports: [CommonModule, ScrollingModule, SelectorFechas],
  templateUrl: './mes.html',
  styleUrl: './mes.css',
})
export class Mes implements OnInit {
  public service = inject(VentaService);

  ngOnInit() {}

  manejarCambioFecha(event: { anio: number; mes: string }) {
    const fechaBusqueda = `${event.anio}-${event.mes}-01`;
    this.service.filtrarPorMes(fechaBusqueda)?.subscribe((data) => {
      this.service.datos.set(this.procesarVentas(data));
    });
  }

  filtrarMes(selector: any) {
    selector.reseteatAHoy();
    this.service.getMes().subscribe((data) => {
      this.service.datos.set(this.procesarVentas(data));
    });
  }

  cargarHistorial() {
    this.service.findHistorial().subscribe((data) => {
      this.service.datos.set(this.procesarVentas(data));
    });
  }

  private procesarVentas(ventas: VentaDto[]): ResumenVentaDto[] {
    const mapa = new Map<string, ResumenVentaDto>();
    ventas.forEach((v) => {
      if (!v.fechaEmision) return;
      const fecha = v.fechaEmision.split('T')[0];
      const item = mapa.get(fecha) || {
        fecha,
        totalEfectivo: 0,
        totalTarjeta: 0,
        totalOtro: 0,
        totalPagado: 0,
        totalBruto: 0,
        cantidadTickets: 0,
      };
      item.totalEfectivo += v.pagoEfectivo ?? 0;
      item.totalTarjeta += v.pagoTarjeta ?? 0;
      item.totalOtro += v.pagoOtro ?? 0;
      item.totalPagado += v.montoTotalPagado ?? 0;
      item.totalBruto += v.montoTotalBruto ?? 0;
      item.cantidadTickets++;
      mapa.set(fecha, item);
    });
    return Array.from(mapa.values()).sort((a, b) => b.fecha.localeCompare(a.fecha));
  }
}
