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

  totales = computed(() => {
    return this.service.datos().reduce(
      (acc, v) => ({
        efectivo: acc.efectivo + (v.totalEfectivo ?? v.pagoEfectivo ?? 0),
        tarjeta: acc.tarjeta + (v.totalTarjeta ?? v.pagoTarjeta ?? 0),
        otro: acc.otro + (v.totalOtro ?? v.pagoOtro ?? 0),
        total: acc.total + (v.totalBruto ?? v.montoTotalBruto ?? 0),
      }),
      { efectivo: 0, tarjeta: 0, otro: 0, total: 0 },
    );
  });
}
