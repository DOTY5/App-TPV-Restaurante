import { Component, inject, OnInit, signal } from '@angular/core';
import { ClientesService } from './clientes-service';
import { CommonModule } from '@angular/common';
import { BotonAtras } from '../../components/boton-atras/boton-atras';
import { ClienteDto } from './clienteDto';
import { Formulario } from '../../components/formulario/formulario';
import { Ventana } from '../../components/ventana/ventana'; // Reintegrado
import { Dialog } from '@angular/cdk/dialog';
import { ScrollingModule } from '@angular/cdk/scrolling';

@Component({
  selector: 'app-clientes',
  standalone: true,
  imports: [CommonModule, BotonAtras, ScrollingModule],
  templateUrl: './clientes.html',
  styleUrl: './clientes.css',
})
export class Clientes implements OnInit {
  private service = inject(ClientesService);
  private dialog = inject(Dialog);

  public listaClientes = signal<ClienteDto[]>([]);
  public cargando = signal(false);

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.cargando.set(true);
    this.service.getClientes().subscribe({
      next: (clis) => {
        this.listaClientes.set(clis);
        this.cargando.set(false);
      },
      error: () => this.cargando.set(false),
    });
  }

  private obtenerCampos(c?: ClienteDto) {
    return [
      {
        nombre: 'nombreFiscal',
        label: 'Nombre Fiscal',
        tipo: 'text',
        valorInicial: c?.nombreFiscal,
        required: true,
      },
      { nombre: 'nif', label: 'NIF / CIF', tipo: 'text', valorInicial: c?.nif, required: true },
      {
        nombre: 'direccionFiscal',
        label: 'Dirección',
        tipo: 'text',
        valorInicial: c?.direccionFiscal,
        required: true,
      },
      {
        nombre: 'telefono',
        label: 'Teléfono',
        tipo: 'text',
        valorInicial: c?.telefono,
        required: true,
      },
      { nombre: 'email', label: 'Email', tipo: 'email', valorInicial: c?.email },
    ];
  }

  nuevo() {
    this.dialog
      .open(Formulario, {
        data: { title: 'Registrar Nuevo Cliente', campos: this.obtenerCampos() },
      })
      .closed.subscribe((res) => {
        if (res) this.service.save(res as ClienteDto).subscribe(() => this.cargar());
      });
  }

  editar(cliente: ClienteDto) {
    this.dialog
      .open(Formulario, {
        data: { title: 'Editar Cliente', campos: this.obtenerCampos(cliente) },
      })
      .closed.subscribe((res) => {
        if (res) {
          this.service.save({ ...cliente, ...res }).subscribe(() => this.cargar());
        }
      });
  }

  borrar(cliente: ClienteDto) {
    this.dialog
      .open<boolean>(Ventana, {
        data: {
          title: 'Confirmar eliminación',
          message: `¿Deseas eliminar a ${cliente.nombreFiscal}?`,
          btnClass: 'btn-danger',
        },
      })
      .closed.subscribe((confirm) => {
        if (confirm && cliente.id) {
          this.service.delete(cliente.id).subscribe(() => this.cargar());
        }
      });
  }
}
