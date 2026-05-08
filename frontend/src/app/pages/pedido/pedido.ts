import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, input, OnInit, Output, signal } from '@angular/core';
import { VentaService } from '../ventas/venta-service';
import { DireccionService } from '../direccion/direccion-service';
import { DireccionCompletaDTO } from '../direccion/direccion-dto';
import { ComerDto, DomicilioDto, RecogerDto } from './tipo-pedido-dto';
import { Formulario } from '../../components/formulario/formulario';
import { Dialog } from '@angular/cdk/dialog';

@Component({
  selector: 'app-pedido',
  imports: [CommonModule],
  templateUrl: './pedido.html',
  styleUrl: './pedido.css',
})
export class Pedido implements OnInit {
  private ventaService = inject(VentaService);
  private direccionService = inject(DireccionService);
  private dialog = inject(Dialog);

  id = input.required<string>();
  tipo = input.required<string>();

  totalPedidos = signal<number>(0);
  montoAcumulado = signal<number>(0);
  direccionCompleta = signal<DireccionCompletaDTO[]>([]);

  datosMesa = signal<ComerDto>({ mesa: 0, nPersonas: 1 });
  datosDomicilio = signal<DomicilioDto>({ telefono: '', direccionId: null });
  datosRecoger = signal<RecogerDto>({ nTicket: 0, nombre: '' });

  @Output() datosCambiados = new EventEmitter<any>();

  ngOnInit() {
    const tipoServicio = this.tipo().toUpperCase();
    const identificador = this.id();

    if (tipoServicio === 'DOMICILIO') {
      this.datosDomicilio.update((d) => ({ ...d, telefono: identificador }));

      this.ventaService.getEstadisticas(identificador).subscribe((res) => {
        this.totalPedidos.set(res.totalPedidos);
        this.montoAcumulado.set(res.montoAcumulado);
      });

      this.direccionService.getDireccionByTelefono(identificador).subscribe((res) => {
        this.direccionCompleta.set(Array.isArray(res) ? res : [res]);
      });
    } else if (tipoServicio === 'MESA')
      this.datosMesa.update((m) => ({ ...m, mesa: +identificador }));
    else if (tipoServicio === 'RECOGER')
      this.datosRecoger.update((r) => ({ ...r, nTicket: +identificador }));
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
    const actual = this.datosDomicilio();

    this.dialog
      .open(Formulario, {
        data: {
          title: 'Detalles del Domicilio',
          campos: [
            { nombre: 'horaDeseada', label: 'Fecha y Hora', tipo: 'fecha', valorInicial: actual.horaDeseada || new Date(), required: true, },
            { nombre: 'detalles', label: 'Notas de entrega', tipo: 'text', valorInicial: actual.detalles || '', placeholder: 'Piso, puerta, código portal...', },
          ],
        },
      })
      .closed.subscribe((result: any) => {
        if (result) {
          this.datosDomicilio.update((prev) => ({
            ...prev,
            horaDeseada: result.horaDeseada,
            detalles: result.detalles,
          }));
        }
      });
  }
}
