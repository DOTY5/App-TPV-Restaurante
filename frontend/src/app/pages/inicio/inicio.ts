import { Component, HostListener, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Formulario } from '../../components/formulario/formulario';
import { Dialog, DialogModule } from '@angular/cdk/dialog';
import { AuthService } from '../../services/auth-service';
import { Ventana } from '../../components/ventana/ventana';
import { UsuarioService } from '../usuarios/usuario-service';
import { UsuarioDto } from '../usuarios/usuario-dto';
import { Reloj } from '../../components/reloj/reloj';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [DialogModule, Reloj],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
})
export class Inicio implements OnInit, OnDestroy {
  private router = inject(Router);
  private dialog = inject(Dialog);
  private authService = inject(AuthService);
  private usuarioService = inject(UsuarioService);

  usuarioActivo = signal<UsuarioDto | null>(null);
  listaUsuarios = signal<UsuarioDto[]>([]);

  mostrarMenuAdmin = signal<boolean>(false);
  private temporizadorAdmin: any = null;

  private dialogoAbierto = false;
  protected readonly window = window;

  @HostListener('window:keydown', ['$event'])
  handleKeyDown(event: KeyboardEvent) {
    if (this.dialogoAbierto) return;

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

  ngOnDestroy(): void {
    if (this.temporizadorAdmin) {
      clearTimeout(this.temporizadorAdmin);
    }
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

  solicitarAccesoAdmin() {
    this.verificarYEjecutar(
      'Acceso de Soporte Técnico',
      'Contraseña de administrador',
      'ADMIN',
      () => {
        this.mostrarMenuAdmin.set(true);
        this.iniciarTemporizadorAutocierre();
      },
    );
  }

  ejecutarHerramienta(endpoint: string) {
    this.iniciarTemporizadorAutocierre();

    if (
      (window as any).JavaFXBridge &&
      typeof (window as any).JavaFXBridge.abrirVentanaBackend === 'function'
    ) {
      (window as any).JavaFXBridge.abrirVentanaBackend(endpoint);
    } else {
      const port = (window as any).SERVER_PORT || '8081';
      window.open(`http://localhost:${port}${endpoint}`, '_blank');
    }
  }

  cerrarMenuAdmin() {
    this.mostrarMenuAdmin.set(false);
    if (this.temporizadorAdmin) {
      clearTimeout(this.temporizadorAdmin);
      this.temporizadorAdmin = null;
    }
  }

  private iniciarTemporizadorAutocierre() {
    if (this.temporizadorAdmin) clearTimeout(this.temporizadorAdmin);

    this.temporizadorAdmin = setTimeout(() => {
      this.cerrarMenuAdmin();
      console.log('Menú de administración bloqueado automáticamente por inactividad.');
    }, 60000);
  }

  navegar(ruta: string) {
    if (ruta === '/caja' || ruta === '/reservas') {
      this.router.navigate([ruta]);
      return;
    }

    this.verificarYEjecutar('Verificar Identidad', 'Contraseña', null, () => {
      this.authService.accesoConcedido = true;
      this.router.navigate([ruta]);
    });
  }

  private verificarYEjecutar(
    titulo: string,
    mensajeLabel: string,
    rolRequerido: 'ADMIN' | 'CAMARERO' | 'COCINA' | 'REPARTIDOR' | null,
    accionExito: () => void,
  ) {
    if (!this.listaUsuarios() || this.listaUsuarios().length === 0) {
      console.log('No se detectaron usuarios en el sistema. Acceso concedido automáticamente.');
      accionExito();
      return;
    }

    if (this.dialogoAbierto) return;

    const opcionesMapeadas = this.listaUsuarios().map((u) => ({
      valor: u.id,
      nombre: u.usuario,
    }));

    this.dialogoAbierto = true;

    const dialogRef = this.dialog.open(Formulario, {
      data: {
        title: titulo,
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
            label: mensajeLabel,
            tipo: 'password',
            placeholder: 'Introduce la contraseña',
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
      this.dialogoAbierto = false;

      if (!resultado || !resultado.contrasena) return;

      if (rolRequerido) {
        const usuarioAValidar = this.listaUsuarios().find(
          (u) => u.id === Number(resultado.usuarioId),
        );
        if (!usuarioAValidar || usuarioAValidar.rol !== rolRequerido) {
          this.dialog.open(Ventana, {
            data: {
              title: 'Permisos Insuficientes',
              message: `El usuario seleccionado no tiene el rol de ${rolRequerido}. Acceso denegado.`,
              btnClass: 'btn-danger',
            },
          });
          return;
        }
      }

      this.authService.validarClaveActivo(resultado.contrasena).subscribe({
        next: (res) => {
          if (res.valido) accionExito();
          else {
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
