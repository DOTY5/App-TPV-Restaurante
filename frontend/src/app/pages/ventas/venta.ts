import { Component, computed, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { RouterLink, RouterOutlet } from '@angular/router';
import { VentaService } from './venta-service';
import { BarraHeramientas } from '../../components/barra-heramientas/barra-heramientas';

@Component({
  selector: 'app-ventas',
  standalone: true,
  imports: [CommonModule, ScrollingModule, RouterOutlet, RouterLink, BarraHeramientas],
  templateUrl: './venta.html',
  styleUrl: './venta.css',
})
export class Venta implements OnInit {
  public service = inject(VentaService);

  ngOnInit(): void {}

  totales = computed(() => {
    const listado = this.service.datos() || [];

    return listado.reduce(
      (acc, v) => {
        if (v.estado && v.estado !== 'PAGADA') return acc;

        return {
          efectivo: acc.efectivo + (v.totalEfectivo ?? v.pagoEfectivo ?? 0),
          tarjeta: acc.tarjeta + (v.totalTarjeta ?? v.pagoTarjeta ?? 0),
          otro: acc.otro + (v.totalOtro ?? v.pagoOtro ?? 0),
          total: acc.total + (v.totalBruto ?? v.montoTotalBruto ?? 0),
          tickets: acc.tickets + (Number(v.cantidadTickets) || (v.nTicket ? 1 : 0)),
        };
      },
      { efectivo: 0, tarjeta: 0, otro: 0, total: 0, tickets: 0 },
    );
  });
}
