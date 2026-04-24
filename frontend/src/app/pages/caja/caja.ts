import { Component, inject, signal } from '@angular/core';
import { Teclado } from '../../components/teclado/teclado';
import { RouterLink } from '@angular/router';
import { EmpresaDto } from '../perfil/perfilDto';
import { UsuarioDto } from '../usuarios/usuariosDto';
import { UsuariosService } from '../usuarios/usuarios-service';
import { PerfilService } from '../perfil/perfil-service';

@Component({
  selector: 'app-caja',
  imports: [Teclado, RouterLink],
  templateUrl: './caja.html',
  styleUrl: './caja.css',
})
export class Caja {
  private empresaService = inject(PerfilService);
  private usuarioService = inject(UsuariosService);

  empresaActiva = signal<EmpresaDto | null>(null);
  usuarioActivo = signal<UsuarioDto | null>(null);

  ngOnInit() {
    this.cargarDatosActivos();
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
}
