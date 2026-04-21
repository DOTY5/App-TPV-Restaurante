import { ScrollingModule } from '@angular/cdk/scrolling';
import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { ResumenVentaDto, VentaDto } from '../ventaDto';
import { VentaService } from '../venta-service';

@Component({
  selector: 'app-mes',
  imports: [CommonModule, ScrollingModule],
  templateUrl: './mes.html',
  styleUrl: './mes.css',
})
export class Mes implements OnInit {
  private service = inject(VentaService);

  listaResumen = signal<ResumenVentaDto[]>([]);

  ngOnInit() {
    this.filtrarMes();
  }

  cargarHistorial(): void {
    this.service.findHistorial().subscribe({
      next: (data) => {
        const agrupar = this.procesarVentas(data);
        this.listaResumen.set(agrupar);
      },
      error: (err) => console.error(err),
    });
  }

  filtrarMes(): void {
    this.service.getMes().subscribe({
      next: (data) => {
        const agrupar = this.procesarVentas(data);
        this.listaResumen.set(agrupar);
      },
      error: (err) => console.error('Error cargando mes:', err),
    });
  }

  private procesarVentas(ventas: VentaDto[]): ResumenVentaDto[] {
    const mapa = new Map<string, ResumenVentaDto>();

    ventas.forEach((v) => {
      if (!v.fechaEmision) return;
      const fecha = v.fechaEmision.split('T')[0];

      if (!mapa.has(fecha)) {
        mapa.set(fecha, {
          fecha,
          totalEfectivo: 0,
          totalTarjeta: 0,
          totalOtro: 0,
          totalPagado: 0,
          totalBruto: 0,
          cantidadTickets: 0,
        });
      }

      const item = mapa.get(fecha)!;
      item.totalEfectivo += v.pagoEfectivo ?? 0;
      item.totalTarjeta += v.pagoTarjeta ?? 0;
      item.totalOtro += v.pagoOtro ?? 0;
      item.totalPagado += v.montoTotalPagado ?? 0;
      item.totalBruto += v.montoTotalBruto ?? 0;
      item.cantidadTickets += 1;
    });

    return Array.from(mapa.values()).sort((a, b) => b.fecha.localeCompare(a.fecha));
  }
}
