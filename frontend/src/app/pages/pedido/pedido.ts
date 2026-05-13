import { CommonModule } from '@angular/common';
import {
  Component,
  computed,
  effect,
  EventEmitter,
  inject,
  input,
  OnInit,
  Output,
  signal,
} from '@angular/core';
import { VentaService } from '../ventas/venta-service';
import { DireccionService } from '../direccion/direccion-service';
import { DireccionCompletaDTO } from '../direccion/direccion-dto';
import { ComerDto, DomicilioDto, RecogerDto } from './tipo-pedido-dto';
import { Formulario } from '../../components/formulario/formulario';
import { Dialog } from '@angular/cdk/dialog';
import { PedidoService } from './pedido-service';
import { DireccionHelperService } from '../direccion/direccion-helper-service';
import { CalleService } from '../calle/calle-service';

@Component({
  selector: 'app-pedido',
  imports: [CommonModule],
  templateUrl: './pedido.html',
  styleUrl: './pedido.css',
})
export class Pedido implements OnInit {
  private ventaService = inject(VentaService);
  private direccionService = inject(DireccionService);
  private pedidoService = inject(PedidoService);
  private dialog = inject(Dialog);

  private dirHelper = inject(DireccionHelperService);
  private calleService = inject(CalleService);

  private cargandoInicial = true;

  id = input.required<string>();
  tipo = input.required<string>();

  totalPedidos = signal<number>(0);
  montoAcumulado = signal<number>(0);
  ultimoPedido = signal<Date | null>(null);
  direccionCompleta = signal<DireccionCompletaDTO[]>([]);

  datosMesa = signal<ComerDto>({ mesa: 0, nPersonas: 1 });
  datosDomicilio = signal<DomicilioDto>({ telefono: '', direccionId: null, detalles: '' });
  datosRecoger = signal<RecogerDto>({ nTicket: 0, nombre: '' });

  @Output() datosCambiados = new EventEmitter<any>();

  constructor() {
    effect(() => {
      const t = this.tipo().toUpperCase(),
        m = this.datosMesa(),
        d = this.datosDomicilio(),
        r = this.datosRecoger();

      if (this.cargandoInicial) return;

      if (t === 'MESA' && m.mesa) this.pedidoService.upsertComer(m, true).subscribe();
      if (t === 'RECOGER' && r.nTicket) this.pedidoService.upsertRecoger(r, true).subscribe();
      if (t === 'DOMICILIO' && d.telefono) this.pedidoService.upsertDomicilio(d, true).subscribe();
    });
  }

  ngOnInit() {
    const t = this.tipo().toUpperCase(),
      id = this.id();

    if (t === 'DOMICILIO') {
      this.datosDomicilio.update((d) => ({ ...d, telefono: id }));

      this.direccionService.getCompleto().subscribe((dirs) => {
        this.direccionCompleta.set(dirs as any);

        this.pedidoService.getDomicilio(id, true).subscribe((cache) => {
          if (cache && cache.direccionId) {
            console.log(cache)
            this.datosDomicilio.set(cache);
            const fecha = cache.horaDeseada ? new Date(cache.horaDeseada) : new Date();
            this.datosDomicilio.set({ ...cache, horaDeseada: fecha, detalles: cache.detalles});
            console.log(cache)
          } else {
            this.pedidoService.getDireccionFrecuente(id).subscribe((dirId) => {
              if (dirId) {
                const direccionFrecuente = this.direccionCompleta().find((d) => d.direccionId === dirId);
                const notasDeLaDireccion = direccionFrecuente?.detalles || '';
                this.datosDomicilio.update((d) => ({ 
                  ...d, 
                  direccionId: dirId, 
                  detalles: notasDeLaDireccion
                }));
              }
            });
          }
          this.cargandoInicial = false;
        });
      });

      this.ventaService.getEstadisticas(id).subscribe((res) => {
        this.totalPedidos.set(res.totalPedidos);
        this.montoAcumulado.set(res.montoAcumulado);
        if (res.ultimoPedido) {
          const fechaLimpia = res.ultimoPedido.replace(' ', 'T');
          this.ultimoPedido.set(new Date(fechaLimpia));
        }
      });
    } else if (t === 'MESA') {
      this.pedidoService.getComer(+id, true).subscribe((cache) => {
        if (cache) this.datosMesa.set(cache);
        else this.datosMesa.set({ mesa: +id, nPersonas: 1 });

        this.cargandoInicial = false;
      });
    } else if (t === 'RECOGER') {
      this.pedidoService.getRecoger(+id, true).subscribe((cache) => {
        if (cache) this.datosRecoger.set(cache);
        else this.datosRecoger.set({ nTicket: +id, nombre: '' });

        this.cargandoInicial = false;
      });
    }
  }

  getDatosActuales() {
    const tipo = this.tipo().toUpperCase();
    if (tipo === 'MESA') return this.datosMesa();
    if (tipo === 'DOMICILIO') return this.datosDomicilio();
    if (tipo === 'RECOGER') return this.datosRecoger();
    return {};
  }

  updateField(tipo: 'mesa' | 'dom' | 'rec', field: string, event: Event) {
    const value = (event.target as HTMLInputElement).value;
    if (tipo === 'mesa') this.datosMesa.update((prev) => ({ ...prev, [field]: value }));
    if (tipo === 'dom') this.datosDomicilio.update((prev) => ({ ...prev, [field]: value }));
    if (tipo === 'rec') this.datosRecoger.update((prev) => ({ ...prev, [field]: value }));

    this.datosCambiados.emit(this.getDatosActuales());
  }

  abrirDetallesDomicilio() {
    this.direccionService.getCompleto().subscribe((direcciones) => {
      this.direccionCompleta.set(direcciones as any);

      const dirsUnicas = direcciones.filter(
        (d, index, self) =>
          d.direccionId &&
          self.findIndex((t) => t.nombreCalle === d.nombreCalle && t.numero == d.numero) === index,
      );

      this.direccionCompleta.set(dirsUnicas as any);

      const opciones = [
        { label: '- Seleccione -', valor: '' },
        ...dirsUnicas.map((d) => ({
          label: `${d.viaTipo} ${d.nombreCalle}, ${d.numero}`,
          valor: d.direccionId,
        })),
      ];

      this.dialog
        .open(Formulario, {
          width: '600px',
          data: {
            title: 'Detalles',
            campos: [
              {
                nombre: 'direccionId', label: 'Dirección', tipo: 'buscador', ancho: '350px',
                required: true,
                valorInicial: this.datosDomicilio().direccionId,
                opciones,
                cols: 8,
              },
              {
                nombre: 'btnNueva', tipo: 'boton', labelBoton: '+ NUEVA', clase: 'btn-success',
                cols: 4,
                callback: () => {
                  this.calleService.getCalles().subscribe((calles) => {
                    this.dirHelper.crearDireccion(calles).subscribe((nuevaDir) => {
                      if (nuevaDir) {
                        this.dialog.closeAll();
                        this.datosDomicilio.update((d) => ({ ...d, direccionId: nuevaDir.id }));
                        this.abrirDetallesDomicilio();
                      }
                    });
                  });
                },
              },
              {
                nombre: 'horaDeseada', label: 'Hora esperada', tipo: 'fecha', ancho: '530px', offsetX: '100',
                verCalendario: false, verMes: false, verAnio: false, 
                required: true,
                valorInicial: this.datosDomicilio().horaDeseada 
                ? new Date(this.datosDomicilio().horaDeseada as any) 
                : new Date(),
                cols: 12,
              },
              {
                nombre: 'detalles', label: 'Notas', tipo: 'text',
                valorInicial: this.datosDomicilio().detalles,
                cols: 12,
              },
            ],
          },
        })
        .closed.subscribe((res: any) => {
          if (!res) return;

          this.datosDomicilio.update((p) => ({ ...p, ...res }));

          this.datosCambiados.emit(this.getDatosActuales());
        });
    });
  }

  direccionSeleccionadaTexto = computed(() => {
    const id = this.datosDomicilio().direccionId;
    if (!id) return null;

    const dir = this.direccionCompleta().find((d) => d.direccionId === id);
    return dir ? `${dir.viaTipo} ${dir.nombreCalle}, ${dir.numero}` : null;
  });

  seleccionarDireccion(id: number) {
    this.datosDomicilio.update((prev) => ({ ...prev, direccionId: id }));
    this.datosCambiados.emit(this.getDatosActuales());
  }
}
