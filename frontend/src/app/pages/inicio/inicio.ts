import { Component, HostListener, inject, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Formulario } from '../../components/formulario/formulario';
import { Dialog, DialogModule } from '@angular/cdk/dialog';
import { AuthService } from '../../services/auth-service';
import { Ventana } from '../../components/ventana/ventana';
import { UsuarioService } from '../usuarios/usuario-service';
import { UsuarioDto } from '../usuarios/usuario-dto';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [DialogModule],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
})
export class Inicio implements OnInit {
  private router = inject(Router);
  private dialog = inject(Dialog);
  private authService = inject(AuthService);
  private usuarioService = inject(UsuarioService);

  usuarioActivo = signal<UsuarioDto | null>(null);
  listaUsuarios = signal<UsuarioDto[]>([]);

  @HostListener('window:keydown', ['$event'])
  handleKeyDown(event: KeyboardEvent) {
    if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement)
      return;

    const routes: Record<string, string> = {
      '1': '/ventas',
      '2': '/productos',
      '3': '/categorias',
      '4': '/usuarios',
      '5': '/perfil',
      '6': '/reservas',
      '7': '/clientes',
      '8': '/direcciones',
      Escape: '/caja',
    };

    if (routes[event.key]) this.navegar(routes[event.key]);
  }

  ngOnInit(): void {
    this.cargarUsuarios();
  }

  cargarUsuarios() {
    this.usuarioService.getAll().subscribe({
      next: (data) => {
        this.listaUsuarios.set(data);
        const activo = data.find((u) => u.activa);
        if (activo) {
          setTimeout(() => {
            this.usuarioActivo.set(activo);
          }, 0);
        }
      },
      error: (err) => console.error('Error al cargar usuarios:', err),
    });
  }

  cambiarUsuarioActivo(idUsuario: any) {
    const idNumerico = Number(idUsuario);
    if (!idNumerico) return;

    this.usuarioService.activar(idNumerico).subscribe({
      next: (usuario) => {
        this.usuarioActivo.set(usuario);
        this.cargarUsuarios();
      },
      error: (err) => console.error('Error al cambiar de usuario:', err),
    });
  }

  navegar(ruta: string) {
    if (ruta === '/caja' || ruta === '/reservas') {
      this.router.navigate([ruta]);
      return;
    }

    const opcionesMapeadas = this.listaUsuarios().map((u) => ({
      valor: u.id,
      nombre: u.usuario,
    }));

    const dialogRef = this.dialog.open(Formulario, {
      data: {
        title: 'Verificar Identidad',
        campos: [
          {
            nombre: 'usuarioId',
            label: 'Usuario ',
            tipo: 'select',
            valorInicial: this.usuarioActivo()?.id,
            opciones: opcionesMapeadas,
            required: true,
          },
          {
            nombre: 'contrasena',
            label: 'Introduce tu contraseña de acceso',
            tipo: 'text',
            placeholder: '••••',
            required: true,
          },
        ],
      },
    });

    setTimeout(() => {
      const formComponente = dialogRef.componentInstance as any;
      if (formComponente?.form) {
        formComponente.form.get('usuarioId')?.valueChanges.subscribe((idSeleccionado: any) => {
          const idNumerico = Number(idSeleccionado);
          if (!idNumerico) return;

          this.usuarioService.activar(idNumerico).subscribe({
            next: (usuario) => {
              this.usuarioActivo.set(usuario);
              this.cargarUsuarios();
            },
            error: (err) => console.error('Error al cambiar usuario en tiempo real:', err),
          });
        });
      }
    }, 0);

    dialogRef.closed.subscribe((resultado: any) => {
      if (!resultado || !resultado.contrasena) return;

      this.authService.validarClaveActivo(resultado.contrasena).subscribe({
        next: (res) => {
          if (res.valido) {
            this.authService.accesoConcedido = true;
            this.router.navigate([ruta]);
          } else {
            this.dialog.open(Ventana, {
              data: {
                title: 'Acceso Denegado',
                message: 'La contraseña introducida es incorrecta. Inténtalo de nuevo.',
                btnClass: 'btn-danger',
              },
            });
          }
        },
        error: (err) => {
          console.error(err);
          this.dialog.open(Ventana, {
            data: {
              title: 'Error de Conexión',
              message: 'No se pudo conectar con el servidor para validar las credenciales.',
              btnClass: 'btn-warning',
            },
          });
        },
      });
    });
  }
}
