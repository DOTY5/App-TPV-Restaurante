import {
  Component,
  inject,
  OnInit,
  signal,
  computed,
  OnDestroy,
  ElementRef,
  ViewChild,
  viewChild,
} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule, DecimalPipe } from '@angular/common';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { DetalleService } from '../detalle/detalle-service';
import { PedidoDetalleDto, PedidoDto } from '../pedido/pedido-dto';
import { PedidoService } from '../pedido/pedido-service';
import { Dialog } from '@angular/cdk/dialog';
import { Ventana } from '../../components/ventana/ventana';
import { DetalleDto } from './detalle-dto';
import { Teclado } from '../../components/teclado/teclado';
import { ProductoService } from '../productos/producto-service';
import { Formulario } from '../../components/formulario/formulario';
import { TransaccionDto, VentaDto } from '../ventas/venta-dto';
import { CobroService } from '../../services/cobro-service';
import { Pedido } from '../pedido/pedido';
import { Observable, of, switchMap, throwError } from 'rxjs';

export interface CobroRequest {
  pedido: PedidoDto;
  venta: VentaDto;
  transaccion: TransaccionDto;
}

@Component({
  selector: 'app-detalles',
  standalone: true,
  imports: [CommonModule, ScrollingModule, DecimalPipe, Teclado, Pedido],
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
  private cobroService = inject(CobroService);

  idPedido = signal<string>('');
  tipoPedido = signal<string>('');
  productos = signal<PedidoDetalleDto[]>([]);
  cargando = signal<boolean>(true);
  guardando = signal<boolean>(false);
  productoActual = signal<DetalleDto | null>(null);

  total = computed(() => this.productos().reduce((acc, item) => acc + (item.subtotal || 0), 0));

  cabeceraPedido = viewChild(Pedido);

  @ViewChild('inCant') inputCantidad!: ElementRef<HTMLInputElement>;

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    const tipo = this.route.snapshot.paramMap.get('tipo');

    if (id && tipo) {
      const tipoNormalizado = tipo.toUpperCase() === 'COMER' ? 'MESA' : tipo.toUpperCase();

      this.idPedido.set(id);
      this.tipoPedido.set(tipoNormalizado);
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
    this.detalleService.getDetalles(id, this.tipoPedido(), true).subscribe({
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

    this.detalleService
      .deleteDetalle(this.idPedido(), this.tipoPedido(), productoId, precio, true)
      .subscribe({
        next: () => {
          this.productos.update((items) =>
            items.filter((p) => !(p.productoId === productoId && p.precioUnitario === precio)),
          );
        },
        error: (err) => console.error('Error al eliminar producto:', err),
      });
  }

  eliminarPedidoCompleto() {
    const dialogRef = this.dialog.open<boolean>(Ventana, {
      data: { title: 'Eliminar Pedido', message: '¿Deseas eliminar el pedido de la tabla cache?', btnClass: 'btn-danger', },
    });

    dialogRef.closed.subscribe((result) => {
      if (!result) return;

      const id = this.idPedido();
      const tipo = this.tipoPedido();

      this.detalleService.clearCache(id, tipo).subscribe({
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

      nuevo.subtotal = nuevo.cantidad * nuevo.precioUnitario - (nuevo.descuento || 0);
      return nuevo;
    });
  }

  agregarProducto(codigo: string) {
    const borrador = this.productoActual();

    if (borrador && borrador.productoId) {
      this.confirmarInsercion();
      return;
    }

    if (codigo) {
      this.productoService.getByCodigo(codigo).subscribe({
        next: (producto) => {
          this.productoActual.set({
            productoId: producto.id,
            codigo: producto.codigo,
            nombreProducto: producto.nombre,
            precioUnitario: producto.precio,
            cantidad: 1,
            descuento: 0,
            subtotal: producto.precio,
            referenciaId: this.idPedido(),
            tipoServicio: this.tipoPedido() as any,
          });

          setTimeout(() => {
            this.inputCantidad.nativeElement.focus();
            this.inputCantidad.nativeElement.select();
          }, 50);
        },
        error: () => {
          console.error('Producto no encontrado');
        },
      });
    }
  }

  confirmarInsercion() {
    const producto = this.productoActual();
    if (!producto || producto.cantidad <= 0 || this.guardando()) return;

    this.guardando.set(true);

    const dataGuardar: DetalleDto = {
      ...producto,
      referenciaId: this.idPedido(),
      tipoServicio: this.tipoPedido() as any,
    };

    this.detalleService.saveDetalle(dataGuardar, true).subscribe({
      next: () => {
        this.cargarDetalles(this.idPedido());
        this.productoActual.set(null);
        this.guardando.set(false);
      },
      error: (err) => {
        console.error('Error al guardar:', err);
        this.guardando.set(false);
      },
    });
  }

  cobrar() {
    const totalAPagar = this.total();

    const dialogRef = this.dialog.open(Formulario, {
      data: {
        titulo: 'Finalizar Venta',
        campos: [
          { nombre: 'pagoEfectivo', label: 'Efectivo', tipo: 'number', valorInicial: totalAPagar, required: true, },
          { nombre: 'pagoTarjeta', label: 'Tarjeta', tipo: 'number', required: true, },
          { nombre: 'pagoOtro', label: 'Otros', tipo: 'number', valorInicial: 0.0, required: true, },
        ],
      },
    });

    dialogRef.closed.subscribe((result) => {
      if (result) this.procesarPago(result);
    });
  }

  private procesarPago(datos: Record<string, any>) {
    const total = this.total();
    const efe = Number(datos['pagoEfectivo']) || 0;
    const tar = Number(datos['pagoTarjeta']) || 0;
    const otr = Number(datos['pagoOtro']) || 0;

    if (efe + tar + otr < total) return alert('Monto insuficiente');

    const datosExtra = this.cabeceraPedido()?.getDatosActuales() || {};

    this.cargando.set(true);

    this.prepararCacheParaCobro(this.tipoPedido(), this.idPedido(), { ...datos, ...datosExtra })
      .pipe(
        switchMap(() => {
          const tipoFinal =
            this.tipoPedido().toUpperCase() === 'COMER' ? 'MESA' : this.tipoPedido().toUpperCase();

          const cobroRequest: CobroRequest = {
            pedido: { usuarioId: 1, tipoServicio: tipoFinal as any, referenciaId: this.idPedido(), },
            venta: { montoTotalBruto: total, tipoServicio: tipoFinal as any, },
            transaccion: { pagoEfectivo: efe, pagoTarjeta: tar, pagoOtro: otr, referencia: 'Venta TPV', },
          };
          return this.cobroService.procesarCobro(cobroRequest);
        }),
      )
      .subscribe({
        next: () => {
          this.cargando.set(false);
          this.router.navigate(['/caja']);
        },
        error: (err) => {
          this.cargando.set(false);
          console.error('Error en cobro:', err);
          alert(err.message || 'Error en el cobro');
        },
      });
  }

  prepararCacheParaCobro(tipo: string, ref: string, datos: any): Observable<any> {
    const tipoUpper = tipo.toUpperCase();

    switch (tipoUpper) {
      case 'COMER':
      case 'MESA':
        return this.pedidoService.upsertComer(
          { mesa: Number(ref), nPersonas: Number(datos.nPersonas) || 1, horaTerminado: new Date() },
          true,
        );

      case 'DOMICILIO':
        if (!datos.direccionId) {
          return throwError(
            () => new Error('La dirección es obligatoria para pedidos a domicilio'),
          );
        }

        return this.pedidoService.upsertDomicilio(
          { telefono: ref, direccionId: Number(datos.direccionId), detalles: datos.detalles || '', horaDeseada: datos.horaDeseada || new Date(), },
          true,
        );

      case 'RECOGER':
        return this.pedidoService.upsertRecoger(
          { nTicket: Number(ref), nombre: datos.nombre || 'Cliente', horaRecogida: new Date() },
          true,
        );

      default:
        return of(null);
    }
  }

  imprimir() {
    window.print();
  }
}
