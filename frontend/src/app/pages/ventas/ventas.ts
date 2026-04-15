import { Component, inject, OnInit, signal } from '@angular/core';
import { VentaDto } from './ventaDto';
import { VentaService } from './venta-service';
import { CommonModule } from '@angular/common';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { BotonAtras } from '../../components/boton-atras/boton-atras';

@Component({
  selector: 'app-ventas',
  imports: [CommonModule, BotonAtras, ScrollingModule],
  templateUrl: './ventas.html',
  styleUrl: './ventas.css',
})
export class Ventas implements OnInit {
  private service = inject(VentaService);

  public listaVentas = signal<VentaDto[]>([]);

  ngOnInit(): void {
    this.cargarHistorial();
  }

  cargarHistorial(): void {
    this.service.findHistorial().subscribe({
      next: (data) => {
        this.listaVentas.set(data);
      },
      error: (err) => console.error('Error:', err),
    });
  }

  getEtiqueta(venta: VentaDto): string {
    if (venta.tipoServicio === 'DOMICILIO') return venta.referenciaId || '';
    return `${venta.tipoServicio} ${venta.referenciaId}`;
  }
}
