import { Component, signal } from '@angular/core';
import { Boton } from '../boton/boton';

@Component({
  selector: 'app-teclado',
  imports: [Boton],
  templateUrl: './teclado.html',
  styleUrl: './teclado.css',
})
export class Teclado {
  protected readonly texto = signal('');

  limpiar() {
    this.texto.set('');
  }

  cobrar() {}

  teclas = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', 'OK'];

  gestionarPresion(tecla: string) {
    if (tecla === 'C') {
      this.texto.update((s) => s.slice(0, -1));
    } else if (tecla === 'OK') {
      console.log('Finalizado:', this.texto());
    } else {
      this.texto.update((s) => s + tecla);
    }
  }
}
