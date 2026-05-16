import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmpresaDto } from './perfil-dto';
import { PerfilService } from './perfil-service';
import { Formulario } from '../../components/formulario/formulario';
import { Dialog } from '@angular/cdk/dialog';
import { Select } from '../../components/select/select';
import { BarraHeramientas } from '../../components/barra-heramientas/barra-heramientas';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [CommonModule, Select, BarraHeramientas],
  templateUrl: './perfil.html',
  styleUrl: './perfil.css',
})
export class Perfil implements OnInit {
  private dialog = inject(Dialog);
  private service = inject(PerfilService);

  listaEmpresas = signal<EmpresaDto[]>([]);
  empresaActual = signal<EmpresaDto | null>(null);

  tieneEmpresas = computed(() => this.listaEmpresas().length > 0);

  ngOnInit() {
    this.cargarEmpresas();
  }

  cargarEmpresas() {
    this.service.getAll().subscribe({
      next: (data) => {
        this.listaEmpresas.set(data);
        const activa = data.find((e) => e.activa);
        if (activa) {
          setTimeout(() => {
            this.empresaActual.set(activa);
          }, 0);
        }
      },
      error: (err) => console.error('Error al cargar:', err),
    });
  }

  onEmpresaChange(event: Event) {
    const select = event.target as HTMLSelectElement;
    const id = Number((event.target as HTMLSelectElement).value);

    select.blur();

    this.service.activar(id).subscribe({
      next: (emp) => {
        this.empresaActual.set(emp);
        this.cargarEmpresas();
      },
    });
  }

  private obtenerCamposEmpresa(empresa?: EmpresaDto): any[] {
    return [
      {
        nombre: 'nombre',
        label: 'Nombre Comercial',
        tipo: 'text',
        valorInicial: empresa?.nombre,
        required: true,
      },
      {
        nombre: 'nif',
        label: 'NIF/CIF',
        tipo: 'text',
        valorInicial: empresa?.nif,
        required: true,
        cols: 6,
      },
      {
        nombre: 'ivaPorcentaje',
        label: 'IVA (%)',
        tipo: 'number',
        valorInicial: empresa?.ivaPorcentaje ?? 10,
        required: true,
        cols: 6,
      },
      {
        nombre: 'direccion',
        label: 'Dirección',
        tipo: 'text',
        valorInicial: empresa?.direccion,
        required: true,
      },
      {
        nombre: 'telefono',
        label: 'Teléfono',
        tipo: 'text',
        valorInicial: empresa?.telefono,
        required: true,
      },
      { nombre: 'email', label: 'Correo Electrónico', tipo: 'text', valorInicial: empresa?.email },
      { nombre: 'web', label: 'Sitio Web', tipo: 'text', valorInicial: empresa?.web },
      { nombre: 'logoUrl', label: 'URL del Logo', tipo: 'text', valorInicial: empresa?.logoUrl },
    ];
  }

  nuevaEmpresa() {
    this.dialog
      .open(Formulario, {
        data: {
          title: 'Registrar Nueva Empresa',
          campos: this.obtenerCamposEmpresa(),
        },
      })
      .closed.subscribe((res) => {
        if (res) {
          this.service.save(res as EmpresaDto).subscribe(() => this.cargarEmpresas());
        }
      });
  }

  editarPerfil() {
    const empresa = this.empresaActual();
    if (!empresa) return;

    this.dialog
      .open(Formulario, {
        data: {
          title: 'Editar Datos de Empresa',
          campos: this.obtenerCamposEmpresa(empresa),
        },
      })
      .closed.subscribe((res) => res && this.actualizarEmpresa(res));
  }

  actualizarSeleccion(id: number) {
    if (!id) return;

    this.service.activar(id).subscribe({
      next: (emp) => {
        this.empresaActual.set(emp);
        this.cargarEmpresas();
      },
      error: (err) => console.error('Error al activar empresa:', err),
    });
  }

  private actualizarEmpresa(datosDelFormulario: any) {
    const empresaPrevia = this.empresaActual();
    if (!empresaPrevia || empresaPrevia.id === undefined) return;

    const empresaDto: EmpresaDto = {
      ...empresaPrevia,
      ...datosDelFormulario,
    };

    this.service.update(empresaPrevia.id, empresaDto).subscribe({
      next: (res) => this.empresaActual.set(res),
      error: (err) => console.error(err),
    });
  }
}
