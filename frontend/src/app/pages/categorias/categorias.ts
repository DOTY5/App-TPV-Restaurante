import { Component, HostListener, inject, signal } from '@angular/core';
import { BotonAtras } from '../../components/boton-atras/boton-atras';
import { CategoriasService } from './categorias-service';
import { CategoriaDto } from './categoriaDto';
import { CommonModule } from '@angular/common';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { Formulario } from '../../components/formulario/formulario';
import { Dialog } from '@angular/cdk/dialog';
import { Ventana } from '../../components/ventana/ventana';

@Component({
  selector: 'app-categorias',
  imports: [CommonModule, BotonAtras, ScrollingModule],
  templateUrl: './categorias.html',
  styleUrl: './categorias.css',
})
export class Categorias {
  private service = inject(CategoriasService);
  private dialog = inject(Dialog);

  public lista = signal<CategoriaDto[]>([]);

  @HostListener('window:keydown', ['$event'])
  manejarTeclas(event: KeyboardEvent) {
    if (event.key === 'Enter') {
      const activo = document.activeElement?.tagName;
      if (
        this.dialog.openDialogs.length > 0 ||
        activo === 'INPUT' ||
        activo === 'SELECT' ||
        activo === 'BUTTON'
      )
        return;

      event.preventDefault();
      this.abrirFormulario();
    }
  }

  ngOnInit(): void {
    this.cargar();
  }

  abrirFormulario() {
    const dialogRef = this.dialog.open(Formulario, {
      data: {
        title: 'Nueva Categoría',
        campos: [{ nombre: 'nombre', label: 'Nombre de Categoría', tipo: 'text', required: true }],
      },
    });

    dialogRef.closed.subscribe((resultado: any) => {
      if (resultado?.nombre) this.guardar(resultado);
    });
  }

  cargar(): void {
    this.service.findAll().subscribe({
      next: (data) => this.lista.set(data),
      error: (err) => console.error('Error al cargar categorías', err),
    });
  }

  private guardar(datos: any): void {
    this.service.save(datos).subscribe({
      next: () => this.cargar(),
      error: (err) => console.error('Error al guardar', err),
    });
  }

  eliminar(cat: CategoriaDto): void {
    this.dialog
      .open<boolean>(Ventana, {
        data: {
          title: 'Confirmar eliminación',
          message: `¿Deseas eliminar la categoría ${cat.nombre}?`,
          btnClass: 'btn-danger',
        },
      })
      .closed.subscribe((confirmado) => {
        if (confirmado) {
          this.service.delete(cat.id!).subscribe(() => this.cargar());
        }
      });
  }
}
