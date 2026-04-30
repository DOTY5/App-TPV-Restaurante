import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule, DecimalPipe } from '@angular/common';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { BotonAtras } from '../../components/boton-atras/boton-atras';
import { DetalleService } from '../detalle/detalle-service'; // Inyectamos el nuevo servicio
import { PedidoDetalleDTO } from '../pedido/pedido-dto';

@Component({
  selector: 'app-detalles',
  standalone: true,
  imports: [CommonModule, ScrollingModule, BotonAtras, DecimalPipe],
  templateUrl: './detalle.html',
  styleUrl: './detalle.css',
})
export class Detalle implements OnInit {
  private route = inject(ActivatedRoute);
  private detalleService = inject(DetalleService); // Cambio de servicio

  idPedido = signal<string>('');
  productos = signal<PedidoDetalleDTO[]>([]);
  cargando = signal<boolean>(true);

  total = computed(() =>
    this.productos().reduce((acc, item) => acc + item.cantidad * item.precioUnitario, 0),
  );

  ngOnInit() {
    // Capturamos el ID de la URL
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.idPedido.set(id);
      this.cargarDetalles(id);
    }
  }

  cargarDetalles(id: string) {
    this.cargando.set(true);
    this.detalleService.getDetalles(id, true).subscribe({
      next: (data) => {
        this.productos.set(data);
        this.cargando.set(false);
      },
      error: (err) => {
        console.error('Error cargando detalles:', err);
        this.cargando.set(false);
      },
    });
  }

  imprimir() {
    window.print();
  }
}
