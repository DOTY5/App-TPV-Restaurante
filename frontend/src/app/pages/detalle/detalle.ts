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
import { TransaccionDto, VentaDto, VentaEstado } from '../ventas/venta-dto';
import { CobroService } from '../../services/cobro-service';
import { Pedido } from '../pedido/pedido';
import { TicketService } from '../../components/ticket/ticket-service';
import { TicketDto } from '../../components/ticket/ticket-dto';
import { PerfilService } from '../perfil/perfil-service';
import { BarraHeramientas } from '../../components/barra-heramientas/barra-heramientas';

export interface CobroRequest {
  pedido: PedidoDto;
  venta: VentaDto;
  transaccion: TransaccionDto;
}

@Component({
  selector: 'app-detalles',
  standalone: true,
  imports: [CommonModule, ScrollingModule, DecimalPipe, Teclado, Pedido, BarraHeramientas],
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
  private perfilService = inject(PerfilService);
  private cobroService = inject(CobroService);
  private ticketService = inject(TicketService);

  idPedido = signal<string>('');
  tipoPedido = signal<string>('');
  productos = signal<PedidoDetalleDto[]>([]);
  cargando = signal<boolean>(true);
  guardando = signal<boolean>(false);
  productoActual = signal<DetalleDto | null>(null);
  ticket = signal<TicketDto | null>(null);

  public idPedidoReal?: number;
  public idVentaReal?: number;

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
      data: {
        title: 'Anular y Eliminar Pedido',
        message:
          '¿Estás seguro de que deseas cancelar este pedido? Se anulará el ticket emitido y se vaciará la mesa.',
        btnClass: 'btn-danger',
      },
    });

    dialogRef.closed.subscribe((result) => {
      if (!result) return;

      const id = this.idPedido();
      const tipo = this.tipoPedido();

      if (this.idVentaReal) {
        this.cargando.set(true);

        this.cobroService.anularVenta(this.idVentaReal).subscribe({
          next: () => {
            console.log(
              'Venta real anulada con éxito en el histórico. Procediendo a limpiar caché...',
            );
            this.ejecutarLimpiezaDeCacheLocalYServidor(id, tipo);
          },
          error: (err) => {
            this.cargando.set(false);
            console.error('Error crítico al intentar anular la venta en el servidor:', err);
            this.mostrarError(
              'Error de Caja',
              'La base de datos rechazó la anulación. El pedido sigue abierto.',
            );
          },
        });
      } else {
        this.ejecutarLimpiezaDeCacheLocalYServidor(id, tipo);
      }
    });
  }

  private ejecutarLimpiezaDeCacheLocalYServidor(id: string, tipo: string) {
    this.cargando.set(true);
    this.detalleService.clearCache(id, tipo).subscribe({
      next: () => {
        this.pedidoService.deletePedidoCache(id, tipo).subscribe({
          next: () => {
            this.cargando.set(false);
            this.router.navigate(['/caja']);
          },
          error: (err) => {
            this.cargando.set(false);
            console.error('Error al eliminar cabecera cache:', err);
          },
        });
      },
      error: (err) => {
        this.cargando.set(false);
        console.error('Error al eliminar detalles cache:', err);
      },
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
    const total = this.total();

    if (total === 0) {
      this.mostrarError('Monto Inválido', 'No se puede cobrar un pedido con un total de 0.00 €.');
      return;
    }

    let dialogRef: any;

    dialogRef = this.dialog.open(Formulario, {
      data: {
        title: 'Finalizar Venta',
        campos: [
          {
            nombre: 'pagoEfectivo',
            label: 'Efectivo',
            tipo: 'number',
            valorInicial: 0,
            required: true,
            cols: 8,
          },
          {
            tipo: 'boton',
            labelBoton: 'Todo en Efectivo',
            clase: 'btn-outline-success mb-3',
            callback: (f: any) => this.ejecutarCobroRapido(total, 0, 0, dialogRef),
            cols: 4,
          },
          {
            nombre: 'pagoTarjeta',
            label: 'Tarjeta',
            tipo: 'number',
            valorInicial: 0,
            required: true,
            cols: 8,
          },
          {
            tipo: 'boton',
            labelBoton: 'Todo en Tarjeta',
            clase: 'btn-outline-primary mb-3',
            callback: (f: any) => this.ejecutarCobroRapido(0, total, 0, dialogRef),
            cols: 4,
          },
          {
            nombre: 'pagoOtro',
            label: 'Otros',
            tipo: 'number',
            valorInicial: 0,
            required: true,
            cols: 8,
          },
          {
            tipo: 'boton',
            labelBoton: 'Todo en Otros',
            clase: 'btn-outline-secondary mb-3',
            callback: (f: any) => this.ejecutarCobroRapido(0, 0, total, dialogRef),
            cols: 4,
          },
          {
            nombre: 'total',
            label: 'Total a Pagar',
            tipo: 'number',
            valorInicial: total,
            readonly: true,
          },
        ],
      },
    });

    dialogRef.closed.subscribe((result: any) => {
      if (result) this.procesarPago(result);
    });
  }

  private ejecutarCobroRapido(efe: number, tar: number, otr: number, dialogRef: any) {
    const datosSimulados = {
      pagoEfectivo: efe,
      pagoTarjeta: tar,
      pagoOtro: otr,
    };

    dialogRef.close(null);
    this.procesarPago(datosSimulados);
  }

  private procesarPago(datos: Record<string, any>) {
    const total = this.total();

    if (total === 0) {
      this.mostrarError('Operación Cancelada', 'El monto total de la venta no puede ser cero.');
      return;
    }

    const efe = Number(datos['pagoEfectivo']) || 0;
    const tar = Number(datos['pagoTarjeta']) || 0;
    const otr = Number(datos['pagoOtro']) || 0;

    if (efe + tar + otr < total) {
      this.mostrarError(
        'Pago Insuficiente',
        'El dinero introducido es menor que el total de la cuenta.',
        false,
      );
      return;
    }

    let tipoFinal = this.tipoPedido().toUpperCase();
    if (tipoFinal === 'COMER') tipoFinal = 'MESA';

    if (!this.idPedidoReal || !this.idVentaReal) {
      this.cargando.set(true);

      const preCobroRequest = {
        pedido: {
          id: this.idPedidoReal,
          usuarioId: 1,
          tipoServicio: tipoFinal,
          referenciaId: this.idPedido(),
        },
        venta: {
          id: this.idVentaReal,
          montoTotalBruto: total,
          tipoServicio: tipoFinal,
          estado: VentaEstado.PENDIENTE,
        },
      };

      this.cobroService.procesarCobro(preCobroRequest).subscribe({
        next: (respuesta) => {
          this.idPedidoReal = respuesta.pedidoId;
          this.idVentaReal = respuesta.ventaId;

          this.cargando.set(false);
          this.procesarPago(datos);
        },
        error: (err) => {
          this.cargando.set(false);
          console.error('Error en pre-registro automático:', err);
          this.mostrarError(
            'Error de Servidor',
            'Hubo un error al inicializar la venta en el servidor.',
          );
        },
      });
      return;
    }

    const cobroRequestPayload = {
      pedido: {
        id: this.idPedidoReal,
        usuarioId: 1,
        tipoServicio: tipoFinal,
        referenciaId: this.idPedido(),
      },
      venta: {
        id: this.idVentaReal,
        montoTotalBruto: total,
        tipoServicio: tipoFinal,
        estado: VentaEstado.PAGADA,
      },
      transaccion: {
        ventaId: this.idVentaReal,
        pagoEfectivo: efe,
        pagoTarjeta: tar,
        pagoOtro: otr,
        referencia: efe > 0 ? 'efectivo' : tar > 0 ? 'tarjeta' : 'otro',
      },
    };

    this.cargando.set(true);

    this.cobroService.registrarPagoFinal(cobroRequestPayload).subscribe({
      next: () => {
        this.cargando.set(false);
        this.router.navigate(['/caja']);
      },
      error: (err) => {
        this.cargando.set(false);
        console.error('Error al liquidar pago:', err);
        this.mostrarError('Fallo de Caja', 'Hubo un error crítico al registrar el pago en caja.');
      },
    });
  }

  imprimir() {
    const total = this.total();

    if (total === 0) {
      this.mostrarError('Monto Inválido', 'No se puede imprimir un pedido con un total de 0.00 €.');
      return;
    }

    const tipoFinal =
      this.tipoPedido().toUpperCase() === 'COMER' ? 'MESA' : this.tipoPedido().toUpperCase();

    const cobroRequest = {
      pedido: {
        id: this.idPedidoReal,
        usuarioId: 1,
        tipoServicio: tipoFinal,
        referenciaId: this.idPedido(),
      },
      venta: {
        id: this.idVentaReal,
        montoTotalBruto: total,
        tipoServicio: tipoFinal,
        estado: VentaEstado.PENDIENTE,
      },
    };

    this.cargando.set(true);

    this.cobroService.procesarCobro(cobroRequest).subscribe({
      next: (respuesta) => {
        this.cargando.set(false);

        this.idPedidoReal = respuesta.pedidoId;
        this.idVentaReal = respuesta.ventaId;

        this.ejecutarImpresionTicket(respuesta.nTicket);
        console.log('Cuenta registrada en estado PENDIENTE e impresa.');
      },
      error: (err) => {
        this.cargando.set(false);
        console.error('Error al pre-registrar la venta:', err);
        this.mostrarError(
          'Error de Impresión',
          'Hubo un error al intentar pre-registrar e imprimir la cuenta.',
        );
      },
    });
  }

  private ejecutarImpresionTicket(nTicketReal: string) {
    this.perfilService.getAll().subscribe({
      next: (empresas) => {
        const empresaActiva = empresas.find((e) => e.activa) || empresas[0];

        const tData: TicketDto = {
          data: {
            nombre: empresaActiva.nombre,
            nif: empresaActiva.nif,
            direccion: empresaActiva.direccion || '',
            telefono: empresaActiva.telefono || '',
            nTicket: nTicketReal,
            fecha: new Date().toISOString(),
            referenciaId: this.idPedido(),
            tipoServicio: this.tipoPedido(),
            nPersonas: this.cabeceraPedido()?.datosMesa().nPersonas || 1,
            total: this.total(),
            iva: empresaActiva.ivaPorcentaje || 10,
            base: this.total() / (1 + (empresaActiva.ivaPorcentaje || 10) / 100),
            cuota: this.total() - this.total() / (1 + (empresaActiva.ivaPorcentaje || 10) / 100),
            nombreRecoger: this.cabeceraPedido()?.datosRecoger().nombre,
          },
          detalles: this.productos().map((p) => ({
            ud: p.cantidad,
            precio: p.precioUnitario,
            concepto: p.nombreProducto,
            suma: p.subtotal,
          })),
        };
        const textoTicket = this.ticketService.generarTextoTicket(tData);

        if (tData && (window as any).AppPrinter)
          (window as any).AppPrinter.imprimirTicket(textoTicket);
        else console.log(textoTicket);
      },
      error: () => {
        console.error('No se pudo cargar los datos de la empresa para el ticket');
        this.mostrarError(
          'Aviso de Ticketera',
          'No se pudieron recuperar los datos fiscales de la empresa para la impresión.',
          false,
        );
      },
    });
  }

  private mostrarError(titulo: string, mensaje: string, esCritico: boolean = true): void {
    this.dialog.open(Ventana, {
      data: {
        title: titulo,
        message: mensaje,
        btnClass: esCritico ? 'btn-danger' : 'btn-warning text-dark',
      },
    });
  }
}
