import { ChangeDetectorRef, Component, OnInit, signal } from '@angular/core';
import { ProductoService } from './producto-service';
import { CommonModule } from '@angular/common';
import { BotonAtras } from '../../components/boton-atras/boton-atras';

@Component({
  selector: 'app-productos',
  imports: [CommonModule, BotonAtras],
  templateUrl: './productos.html',
  styleUrl: './productos.css',
})
export class Productos implements OnInit {
  public listaProductos: any[] = [];

  constructor(
    private service: ProductoService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.service.findLista().subscribe({
      next: (data) => {
        this.listaProductos = data;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error al cargar productos', err);
      },
    });
  }

  agregarAlPedido(prod: any): void {
    console.log('Agregado:', prod.nombre);
  }
}
