import { Component } from '@angular/core';
import { Boton } from '../../components/boton/boton';
import { Teclado } from '../../components/teclado/teclado';

@Component({
  selector: 'app-ventas',
  imports: [Boton, Teclado],
  templateUrl: './ventas.html',
  styleUrl: './ventas.css',
})
export class Ventas {
  procesarPago() {
    console.log('Procesando pago...');
    alert('¡Venta realizada!');
  }

  limpiarMesa() {
    console.log('Limpiando mesa...');
  }
}
