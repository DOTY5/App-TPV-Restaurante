import {
  Component,
  inject,
  OnInit,
  signal,
  computed,
  OnDestroy,
  ElementRef,
  ViewChild,
} from '@angular/core';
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
  guardando = signal<boolean>(false);
  productoActual = signal<DetalleDto | null>(null);

  total = computed(() => this.productos().reduce((acc, item) => acc + (item.subtotal || 0), 0));

  @ViewChild('inCant') inputCantidad!: ElementRef<HTMLInputElement>;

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

  eliminarProducto(item: PedidoDetalleDto) {
    const productoId = item.productoId;
    const precio = item.precioUnitario;

    if (!productoId) return;

    this.detalleService.deleteDetalle(this.idPedido(), productoId, precio, true).subscribe({
      next: () => {
        this.productos.update((items) =>
          items.filter((p) => !(p.productoId === productoId && p.precioUnitario === precio)),
        );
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

  actualizarDraft(campo: keyof PedidoDetalleDto, valor: string | number) {
    this.productoActual.update((actual) => {
      if (!actual) return null;

      const nuevo = { ...actual };
      if (campo === 'cantidad') nuevo.cantidad = Number(valor) || 0;
      if (campo === 'precioUnitario') nuevo.precioUnitario = Number(valor) || 0;
      if (campo === 'descuento') nuevo.descuento = Number(valor) || 0;

      // Actualizamos el subtotal dentro del objeto también para el envío a DB
      nuevo.subtotal = nuevo.cantidad * nuevo.precioUnitario - (nuevo.descuento || 0);
      return nuevo;
    });
  }

  agregarProducto(codigo: string) {
    const borrador = this.productoActual();

    // CASO 1: Si ya hay un producto cargado, el 'Ok' del teclado confirma la inserción
    if (borrador && borrador.productoId) {
      this.confirmarInsercion();
      return;
    }

    // CASO 2: Si el formulario está vacío, buscamos el producto por código
    if (codigo) {
      this.productoService.getByCodigo(codigo).subscribe({
        next: (producto) => {
          this.productoActual.set({
            productoId: producto.id,
            nombreProducto: producto.nombre,
            precioUnitario: producto.precio,
            cantidad: 1,
            descuento: 0,
            subtotal: producto.precio,
          });

          // Enfocamos cantidad para que el usuario pueda cambiarla si quiere
          setTimeout(() => {
            this.inputCantidad.nativeElement.focus();
            this.inputCantidad.nativeElement.select();
          }, 50);
        },
        error: () => {
          // Opcional: limpiar teclado si no existe
          console.error('Producto no encontrado');
        },
      });
    }
  }

  confirmarInsercion() {
    const producto = this.productoActual();
    // 2. Si ya estamos guardando o no hay producto, salimos
    if (!producto || producto.cantidad <= 0 || this.guardando()) return;

    // 3. Bloqueamos nuevas peticiones
    this.guardando.set(true);

    const dataGuardar = { ...producto, referenciaId: this.idPedido() };

    this.detalleService.saveDetalle(dataGuardar, true).subscribe({
      next: () => {
        this.cargarDetalles(this.idPedido());
        this.productoActual.set(null);
        this.guardando.set(false); // 4. Desbloqueamos
      },
      error: (err) => {
        console.error('Error al guardar:', err);
        this.guardando.set(false); // 5. Desbloqueamos también en caso de error
      },
    });
  }

  imprimir() {
    window.print();
  }
}
