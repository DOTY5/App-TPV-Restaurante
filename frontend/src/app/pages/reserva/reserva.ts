import { Component, HostListener, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { Dialog } from '@angular/cdk/dialog';
import { BotonAtras } from '../../components/boton-atras/boton-atras';
import { Formulario } from '../../components/formulario/formulario';
import { Ventana } from '../../components/ventana/ventana';
import { ReservaService } from './reserva-service';
import { ReservaDTO } from './reserva-dto';

@Component({
  selector: 'app-reservas',
  standalone: true,
  imports: [CommonModule, BotonAtras, ScrollingModule],
  templateUrl: './reserva.html',
  styleUrl: './reserva.css',
})
export class Reserva implements OnInit {
  private service = inject(ReservaService);
  private dialog = inject(Dialog);

  public cargando = signal(false);
  public lista = signal<ReservaDTO[]>([]);

  @HostListener('window:keydown', ['$event'])
  manejarTeclas(event: KeyboardEvent) {
    if (event.key === 'Enter') {
      const activo = document.activeElement?.tagName;
      if (this.dialog.openDialogs.length > 0 || ['INPUT', 'SELECT', 'BUTTON'].includes(activo!))
        return;

      event.preventDefault();
      this.nuevaReserva();
    }
  }

  ngOnInit(): void {
    this.cargar();
  }

  private obtenerCampos(r?: ReservaDTO) {
    return [
      {
        nombre: 'nombre',
        label: 'Nombre del Cliente',
        tipo: 'text',
        valorInicial: r?.nombre,
        required: true,
        cols: 6,
      },
      {
        nombre: 'telefono',
        label: 'Teléfono',
        tipo: 'text',
        valorInicial: r?.telefono,
        required: true,
        cols: 6,
      },
      {
        tipo: 'fecha',
        nombre: 'fecha',
        label: 'Fecha',
        configCalendario: {
          verCalendario: true,
          verMes: true,
          verAnio: true,
          verTiempo: true,
        },
      },
      {
        nombre: 'nPersonas',
        label: 'Nº Personas',
        tipo: 'number',
        valorInicial: r?.nPersonas || 1,
        required: true,
        cols: 6,
      },
      {
        nombre: 'estado',
        label: 'Estado',
        tipo: 'select',
        opciones: ['PENDIENTE', 'CONFIRMADA', 'CANCELADA', 'FINALIZADA'],
        valorInicial: r?.estado || 'PENDIENTE',
        required: true,
        cols: 6,
      },
      {
        nombre: 'detalles',
        label: 'Detalles / Notas',
        tipo: 'text',
        valorInicial: r?.detalles,
        required: false,
        cols: 12,
      },
    ];
  }

  nuevaReserva() {
    this.dialog
      .open(Formulario, {
        data: { title: 'Nueva Reserva', campos: this.obtenerCampos() },
      })
      .closed.subscribe((res: any) => {
        if (res) this.guardar(res);
      });
  }

  editar(reserva: ReservaDTO) {
    this.dialog
      .open(Formulario, {
        data: { title: 'Editar Reserva', campos: this.obtenerCampos(reserva) },
      })
      .closed.subscribe((res: any) => {
        if (res) this.guardar({ ...reserva, ...res });
      });
  }

  cargar(): void {
    this.cargando.set(true);
    this.service.getAll().subscribe({
      next: (data) => {
        this.lista.set(data);
        setTimeout(() => this.cargando.set(false), 500);
      },
      error: () => this.cargando.set(false),
    });
  }

  private guardar(datos: ReservaDTO): void {
    const peticion = datos.id ? this.service.update(datos.id, datos) : this.service.create(datos);

    peticion.subscribe(() => this.cargar());
  }

  eliminar(res: ReservaDTO): void {
    this.dialog
      .open<boolean>(Ventana, {
        data: {
          title: 'Confirmar eliminación',
          message: `¿Deseas eliminar la reserva de ${res.nombre}?`,
          btnClass: 'btn-danger',
        },
      })
      .closed.subscribe((confirmado) => {
        if (confirmado && res.id) {
          this.service.delete(res.id).subscribe(() => this.cargar());
        }
      });
  }
}
