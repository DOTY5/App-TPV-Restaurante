import { Component, inject, OnInit, signal, computed, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule, DecimalPipe } from '@angular/common';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { BotonAtras } from '../../components/boton-atras/boton-atras';
import { DetalleService } from '../detalle/detalle-service'; // Inyectamos el nuevo servicio
import { PedidoDetalleDto } from '../pedido/pedido-dto';
import { PedidoService } from '../pedido/pedido-service';
import { Dialog } from '@angular/cdk/dialog';
import { Ventana } from '../../components/ventana/ventana';
import { DetalleDto } from './detalle-dto';
import { Teclado } from '../../components/teclado/teclado';
import { ProductoService } from '../productos/producto-service';

@Component({
  selector: 'app-detalles',
  standalone: true,
  imports: [CommonModule, ScrollingModule, BotonAtras, DecimalPipe, Teclado],
  templateUrl: './detalle.html',
  styleUrl: './detalle.css',
})
export class Detalle implements OnInit, OnDestroy {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private dialog = inject(Dialog);

  private pedidoService = inject(PedidoService);
  private detalleService = inject(DetalleService);
  private productoService = inject(ProductoService);

  idPedido = signal<string>('');
  tipoPedido = signal<string>('');
  productos = signal<PedidoDetalleDto[]>([]);
  cargando = signal<boolean>(true);
  productoActual = signal<DetalleDto | null>(null);

  total = computed(() => this.productos().reduce((acc, item) => acc + (item.subtotal || 0), 0));

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    const tipo = this.route.snapshot.paramMap.get('tipo');

    if (id && tipo) {
      this.idPedido.set(id);
      this.tipoPedido.set(tipo);
      this.cargarDetalles(id);
    }
  }

  ngOnDestroy() {
    if (this.productos().length === 0) {
      const id = this.idPedido();
      const tipo = this.tipoPedido();

      this.pedidoService.deletePedidoCache(id, tipo).subscribe({
        next: () => console.log('Borrado confirmado en DB'),
        error: (err) => console.error('Error en sincronización:', err),
      });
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

  eliminarProducto(productoId?: number) {
    if (!productoId) return;

    this.detalleService.deleteDetalle(this.idPedido(), productoId, true).subscribe({
      next: () => {
        this.productos.update((items) => items.filter((p) => p.productoId !== productoId));
      },
      error: (err) => {
        console.error('Error al eliminar producto:', err);
      },
    });
  }

  eliminarPedidoCompleto() {
    const dialogRef = this.dialog.open<boolean>(Ventana, {
      data: {
        title: 'Eliminar Pedido',
        message: '¿Deseas eliminar el pedido de la tabla cache?',
        btnClass: 'btn-danger',
      },
    });

    dialogRef.closed.subscribe((result) => {
      if (!result) return;

      const id = this.idPedido();
      const tipo = this.tipoPedido();

      this.detalleService.clearCache(id).subscribe({
        next: () => {
          this.pedidoService.deletePedidoCache(id, tipo).subscribe({
            next: () => this.router.navigate(['/caja']),
            error: (err) => console.error('Error al eliminar cabecera cache', err),
          });
        },
        error: (err) => console.error('Error al eliminar detalles cache', err),
      });
    });
  }

  agregarProducto(codigo: string) {
    if (!codigo) return;

    this.productoService.getById(Number(codigo)).subscribe({
      next: (producto) => {
        const nuevoDetalle: DetalleDto = {
          productoId: producto.id,
          nombreProducto: producto.nombre,
          precioUnitario: producto.precio,
          cantidad: 1,
          descuento: 0,
        };

        this.productoActual.set(nuevoDetalle);

        const dataGuardar: any = { ...nuevoDetalle, referenciaId: this.idPedido() };

        this.detalleService.saveDetalle(dataGuardar, true).subscribe({
          next: () => this.cargarDetalles(this.idPedido()),
          error: (err) => console.error(err),
        });
      },
    });
  }

  private enviarDetalle(dto: DetalleDto) {
    this.detalleService.saveDetalle(dto, true).subscribe({
      next: () => this.cargarDetalles(this.idPedido()),
      error: (err) => console.error(err),
    });
  }

  imprimir() {
    window.print();
  }
}
