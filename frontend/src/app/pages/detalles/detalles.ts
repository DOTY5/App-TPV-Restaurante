import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // Necesario para el pipe currency y *ngIf
import { BotonAtras } from '../../components/boton-atras/boton-atras';

// 1. Definimos la interfaz aquí mismo para que no dé error
export interface DetalleVenta {
  id: number;
  cantidad: number;
  precioUnitario: number;
  subtotal: number;
  producto: {
    nombre: string;
  };
}

@Component({
  selector: 'app-detalles',
  standalone: true, // Asegúrate de que sea standalone si usas imports
  imports: [CommonModule, BotonAtras],
  templateUrl: './detalles.html',
  styleUrl: './detalles.css',
})
export class Detalles implements OnInit {
  public detalle!: DetalleVenta;
  public cargando: boolean = true;

  // Si aún no tienes el servicio creado, puedes comentarlo en el constructor
  constructor() {}

  ngOnInit(): void {
    // DATOS DE PRUEBA: Se verán inmediatamente al cargar
    this.detalle = {
      id: 101,
      cantidad: 2,
      precioUnitario: 2.5,
      subtotal: 5.0,
      producto: {
        nombre: 'Coca Cola 33cl',
      },
    };
    this.cargando = false;
  }
}
