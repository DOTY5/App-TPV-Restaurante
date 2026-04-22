import { Component, computed, inject, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { BotonAtras } from '../../components/boton-atras/boton-atras';
import { RouterLink, RouterOutlet } from '@angular/router';
import { VentaService } from './venta-service';

@Component({
  selector: 'app-ventas',
  imports: [CommonModule, BotonAtras, ScrollingModule, RouterOutlet, RouterLink],
  templateUrl: './ventas.html',
  styleUrl: './ventas.css',
})
export class Ventas implements OnInit {
  public service = inject(VentaService);

  ngOnInit(): void {}

  // En ventas.ts
  totales = computed(() => {
    const datos = this.service.datos();

    return datos.reduce(
      (acc, v) => {
        const pagado = v.montoTotalPagado ?? v.totalPagado ?? 0;
        const efectivo = v.pagoEfectivo ?? v.totalEfectivo ?? 0;
        const tarjeta = v.pagoTarjeta ?? v.totalTarjeta ?? 0;

        return {
          efectivo: acc.efectivo + efectivo,
          tarjeta: acc.tarjeta + tarjeta,
          total: acc.total + pagado,
        };
      },
      { efectivo: 0, tarjeta: 0, total: 0 },
    );
  });
}
