import { Component, inject, signal } from '@angular/core';
import { UsuarioDto } from './usuario-dto';
import { Formulario } from '../../components/formulario/formulario';
import { Dialog } from '@angular/cdk/dialog';
import { UsuarioService } from './usuario-service';
import { Select } from '../../components/select/select';
import { BarraHeramientas } from '../../components/barra-heramientas/barra-heramientas';

@Component({
  selector: 'app-usuarios',
  imports: [Select, BarraHeramientas],
  templateUrl: './usuario.html',
  styleUrl: './usuario.css',
})
export class Usuario {
  private service = inject(UsuarioService);
  private dialog = inject(Dialog);

  listaUsuarios = signal<UsuarioDto[]>([]);
  usuarioSeleccionado = signal<UsuarioDto | null>(null);

  ngOnInit() {
    this.cargarUsuarios();
  }

  cargarUsuarios() {
    this.service.getAll().subscribe({
      next: (data) => {
        this.listaUsuarios.set(data);
        const activo = data.find((u) => u.activa);
        if (activo) {
          setTimeout(() => {
            this.usuarioSeleccionado.set(activo);
          }, 0);
        }
      },
      error: (err) => console.error('Error al cargar usuarios:', err),
    });
  }

  onUsuarioChange(event: Event) {
    const select = event.target as HTMLSelectElement;
    const id = Number(select.value);

    select.blur();

    this.service.activar(id).subscribe({
      next: (u) => {
        this.usuarioSeleccionado.set(u);
        this.cargarUsuarios();
      },
    });
  }

  private obtenerCampos(u?: UsuarioDto) {
    return [
      {
        nombre: 'nombre',
        label: 'Nombre Completo',
        tipo: 'text',
        valorInicial: u?.nombre,
        required: true,
      },
      {
        nombre: 'usuario',
        label: 'Nombre de Usuario',
        tipo: 'text',
        valorInicial: u?.usuario,
        required: true,
      },
      {
        nombre: 'contrasena',
        label: 'Contraseña',
        tipo: 'password',
        required: !u,
        placeholder: 'Inserte contraseña',
      },
      {
        nombre: 'rol',
        label: 'Rol del Sistema',
        tipo: 'select',
        valorInicial: u?.rol || 'CAMARERO',
        opciones: ['ADMIN', 'CAMARERO', 'COCINA', 'REPARTIDOR'],
        required: true,
      },
    ];
  }

  nuevoUsuario() {
    this.dialog
      .open(Formulario, {
        data: {
          title: 'Registrar Nuevo Usuario',
          campos: this.obtenerCampos(),
        },
      })
      .closed.subscribe((res) => {
        if (res) {
          this.service.save(res as UsuarioDto).subscribe({
            next: (nuevo) => {
              this.cargarUsuarios();
              this.usuarioSeleccionado.set(nuevo);
            },
            error: (err) => console.error('Error al crear usuario:', err),
          });
        }
      });
  }

  editarUsuario() {
    const actual = this.usuarioSeleccionado();
    if (!actual) return;

    this.dialog
      .open(Formulario, {
        data: {
          title: 'Editar Usuario',
          campos: this.obtenerCampos(actual),
        },
      })
      .closed.subscribe((res) => res && this.actualizarUsuario(res));
  }

  private actualizarUsuario(datosDelFormulario: any) {
    const usuarioPrevio = this.usuarioSeleccionado();
    if (!usuarioPrevio || usuarioPrevio.id === undefined) return;

    const usuarioDto: UsuarioDto = {
      ...usuarioPrevio,
      ...datosDelFormulario,
    };

    this.service.update(usuarioPrevio.id, usuarioDto).subscribe({
      next: (res) => {
        this.usuarioSeleccionado.set(res);
        this.cargarUsuarios();
      },
      error: (err) => console.error('Error al actualizar usuario:', err),
    });
  }

  actualizarSeleccion(id: any) {
    const idNumerico = Number(id);
    if (!idNumerico) return;

    this.service.activar(idNumerico).subscribe({
      next: (u) => {
        this.usuarioSeleccionado.set(u);
        this.cargarUsuarios();
      },
    });
  }
}
