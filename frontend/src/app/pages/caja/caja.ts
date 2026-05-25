import { Component, inject, signal, OnInit, OnDestroy } from '@angular/core';
import { Teclado } from '../../components/teclado/teclado';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NgClass } from '@angular/common';
import { EmpresaDto } from '../perfil/perfil-dto';
import { UsuarioDto } from '../usuarios/usuario-dto';
import { UsuarioService } from '../usuarios/usuario-service';
import { PerfilService } from '../perfil/perfil-service';
import { PedidoService } from '../pedido/pedido-service';
import { ComerDto, DomicilioDto, RecogerDto } from '../pedido/tipo-pedido-dto';
import { BarraHeramientas } from '../../components/barra-heramientas/barra-heramientas';
import { timer, Subscription } from 'rxjs';
import { switchMap } from 'rxjs/operators';
import { ApiService } from '../../services/api-service';

@Component({
  selector: 'app-caja',
  imports: [Teclado, RouterLink, BarraHeramientas, NgClass, CommonModule],
  templateUrl: './caja.html',
  styleUrl: './caja.css',
})
export class Caja implements OnInit {
  private empresaService = inject(PerfilService);
  private usuarioService = inject(UsuarioService);
  private pedidoService = inject(PedidoService);
  private router = inject(Router);

  empresaActiva = signal<EmpresaDto | null>(null);
  usuarioActivo = signal<UsuarioDto | null>(null);

  pedidosMesa = signal<ComerDto[]>([]);
  pedidosDomicilio = signal<DomicilioDto[]>([]);
  pedidosRecoger = signal<RecogerDto[]>([]);

  private bucleSincronizacion?: Subscription;
  estado = signal<string>('Sincronizador automático apagado.');
  private api = inject(ApiService);

  ngOnInit() {
    this.cargarDatosActivos();
    this.cargarPedidos();
    this.iniciarDespertadorAutomatico();
    this.pedidoService.pedidoBorrado$.subscribe(() => {
      this.cargarPedidos();
    });
  }

  ngOnDestroy(): void {
    if (this.bucleSincronizacion) {
      this.bucleSincronizacion.unsubscribe();
    }
  }

  cargarDatosActivos() {
    this.empresaService.getAll().subscribe((data) => {
      const activa = data.find((e) => e.activa);
      if (activa) this.empresaActiva.set(activa);
    });

    this.usuarioService.getAll().subscribe((data) => {
      const activo = data.find((u) => u.activa);
      if (activo) this.usuarioActivo.set(activo);
    });
  }

  cargarPedidos() {
    this.pedidoService.getAllComer().subscribe((data) => this.pedidosMesa.set(data));
    this.pedidoService.getAllDomicilio().subscribe((data) => this.pedidosDomicilio.set(data));
    this.pedidoService.getAllRecoger().subscribe((data) => this.pedidosRecoger.set(data));
  }

  gestionarOk(codigo: string) {
    if (!codigo) return;
    const longitud = codigo.length;
    const valorNumerico = parseInt(codigo, 10);
    if (isNaN(valorNumerico)) return;

    if (longitud >= 9) this.procesarDomicilio(codigo);
    else if (longitud === 4) this.procesarRecoger(valorNumerico);
    else this.procesarMesa(valorNumerico);
  }

  private procesarMesa(mesa: number) {
    const activa = this.pedidosMesa().find((m) => m.mesa === mesa);
    if (activa) this.router.navigate(['/detalles', mesa, 'comer']);
    else {
      this.pedidoService.upsertComer({ mesa, nPersonas: 1 }).subscribe(() => {
        this.cargarPedidos();
        this.router.navigate(['/detalles', mesa, 'comer']);
      });
    }
  }

  private procesarRecoger(nTicket: number) {
    const activa = this.pedidosRecoger().find((r) => r.nTicket === nTicket);
    if (activa) this.router.navigate(['/detalles', nTicket, 'pedido']);
    else {
      this.pedidoService.upsertRecoger({ nTicket, nombre: 'Cliente' }).subscribe(() => {
        this.cargarPedidos();
        this.router.navigate(['/detalles', nTicket, 'pedido']);
      });
    }
  }

  private procesarDomicilio(telefono: string) {
    const activa = this.pedidosDomicilio().find((d) => d.telefono === telefono);
    if (activa) this.router.navigate(['/detalles', telefono, 'domicilio']);
    else {
      this.pedidoService.upsertDomicilio({ telefono, direccionId: null }).subscribe(() => {
        this.cargarPedidos();
        this.router.navigate(['/detalles', telefono, 'domicilio']);
      });
    }
  }

  crearRecoger() {
    const ticketsActuales = this.pedidosRecoger();
    const maxTicket =
      ticketsActuales.length > 0 ? Math.max(...ticketsActuales.map((t) => t.nTicket)) : 0;
    const nuevoTicket = maxTicket + 1;

    this.pedidoService.upsertRecoger({ nTicket: nuevoTicket }, true).subscribe({
      next: (res) => {
        this.router.navigate(['/detalles', res.nTicket, 'recoger']);
      },
      error: (err) => console.error('Error al crear cabecera:', err),
    });
  }

  iniciarDespertadorAutomatico(): void {
    this.bucleSincronizacion = timer(0, 10000)
      .pipe(
        switchMap(() => {
          this.estado.set('Avisando al TPV que revise la Web...');

          return this.api.postJson<string>('tpv/transferencia/importar', null);
        }),
      )
      .subscribe({
        next: (mensajeDelBackend) => {
          const horaActual = new Date().toLocaleTimeString();
          this.estado.set(`${mensajeDelBackend} (${horaActual})`);
          console.log(this.estado());
          this.cargarPedidos();
        },
        error: (err) => {
          this.estado.set(`Error en segundo plano: ${err.message}`);
        },
      });
  }
}
