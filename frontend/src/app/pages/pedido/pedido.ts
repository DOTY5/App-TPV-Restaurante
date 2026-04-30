import { Component, inject, signal } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { PedidoDto } from './pedido-dto';
import { PedidoService } from './pedido-service';
import { BotonAtras } from '../../components/boton-atras/boton-atras';

@Component({
  selector: 'app-pedido',
  imports: [BotonAtras],
  templateUrl: './pedido.html',
  styleUrl: './pedido.css',
})
export class Pedido {
  private service = inject(PedidoService);

  pedidosMesa = signal<PedidoDto[]>([]);
  pedidosDomicilio = signal<PedidoDto[]>([]);
  pedidosRecoger = signal<PedidoDto[]>([]);

  cargarTodo() {
    this.service.getHistorial().subscribe((pedidos) => {
      this.pedidosMesa.set(pedidos.filter((p) => p.tipoServicio === 'MESA'));
      this.pedidosDomicilio.set(pedidos.filter((p) => p.tipoServicio === 'DOMICILIO'));
      this.pedidosRecoger.set(pedidos.filter((p) => p.tipoServicio === 'RECOGER'));
    });
  }
}
