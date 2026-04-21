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
    const ventas = this.service.listaVentas();

    return ventas.reduce(
      (acc, v) => ({
        efectivo: acc.efectivo + (v.pagoEfectivo ?? 0),
        tarjeta: acc.tarjeta + (v.pagoTarjeta ?? 0),
        total: acc.total + (v.montoTotalPagado ?? 0),
      }),
      { efectivo: 0, tarjeta: 0, total: 0 },
    );
  });
}
