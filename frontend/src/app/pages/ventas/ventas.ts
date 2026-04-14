import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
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
  public listaVentas: VentaDto[] = [];

  constructor(
    private service: VentaService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.service.findHistorial().subscribe({
      next: (data) => {
        this.listaVentas = data;
        this.cdr.detectChanges(); // 3. ¡Obliga a Angular a pintar!
      },
      error: (err) => {
        console.error('Error al cargar ventas', err);
      },
    });
  }

  getEtiqueta(venta: any): string {
    if (venta.tipoServicio === 'DOMICILIO') {
      return venta.referenciaId;
    }
    return `${venta.tipoServicio} - ${venta.referenciaId}`;
  }
}
