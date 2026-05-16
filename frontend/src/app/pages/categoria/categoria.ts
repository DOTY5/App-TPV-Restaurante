import { Component, HostListener, inject, signal } from '@angular/core';
import { CategoriaService } from './categoria-service';
import { CategoriaDto } from './categoria-dto';
import { CommonModule } from '@angular/common';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { Formulario } from '../../components/formulario/formulario';
import { Dialog } from '@angular/cdk/dialog';
import { Ventana } from '../../components/ventana/ventana';
import { BarraHeramientas } from '../../components/barra-heramientas/barra-heramientas';

@Component({
  selector: 'app-categorias',
  imports: [CommonModule, ScrollingModule, BarraHeramientas],
  templateUrl: './categoria.html',
  styleUrl: './categoria.css',
})
export class Categorias {
  private service = inject(CategoriaService);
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
      this.nuevoCategoria();
    }
  }

  ngOnInit(): void {
    this.cargar();
  }

  private obtenerCampos(c?: CategoriaDto) {
    return [
      {
        nombre: 'nombre',
        label: 'Nombre de Categoría',
        tipo: 'text',
        valorInicial: c?.nombre,
        required: true,
      },
    ];
  }

  nuevoCategoria() {
    this.dialog
      .open(Formulario, {
        data: { title: 'Nueva Categoría', campos: this.obtenerCampos() },
      })
      .closed.subscribe((res: any) => {
        if (res) this.guardar(res);
      });
  }

  editar(categoria: CategoriaDto) {
    this.dialog
      .open(Formulario, {
        data: { title: 'Editar Categoría', campos: this.obtenerCampos(categoria) },
      })
      .closed.subscribe((res: any) => {
        if (res) {
          this.guardar({ ...categoria, ...res });
        }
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
