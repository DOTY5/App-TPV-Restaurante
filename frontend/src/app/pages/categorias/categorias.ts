import { Component, inject, signal } from '@angular/core';
import { BotonAtras } from '../../components/boton-atras/boton-atras';
import { CategoriasService } from './categorias-service';
import { CategoriaDto } from './categoriaDto';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-categorias',
  imports: [CommonModule, BotonAtras],
  templateUrl: './categorias.html',
  styleUrl: './categorias.css',
})
export class Categorias {
  private service = inject(CategoriasService);

  public lista = signal<CategoriaDto[]>([]);

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.service.findAll().subscribe({
      next: (data) => this.lista.set(data),
      error: (err) => console.error('Error al cargar categorías', err),
    });
  }

  agregar(): void {
    const nombre = prompt('Nombre de la nueva categoría:');
    if (nombre?.trim()) {
      this.service.save({ nombre: nombre.trim() }).subscribe(() => this.cargar());
    }
  }

  eliminar(id: number | undefined): void {
    if (id === undefined) return;

    if (confirm('¿Eliminar categoría?')) {
      this.service.delete(id).subscribe(() => this.cargar());
    }
  }
}
