import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-boton',
  templateUrl: './boton.html',
  styleUrl: './boton.css',
})
export class Boton {
  texto = input.required<string>();
  color = input<string>('btn-primary');
  icono = input<string | null>(null);
  deshabilitado = input<boolean>(false);

  presionado = output<string>();

  handleInteraction(event: MouseEvent) {
    event.preventDefault();
    event.stopPropagation();

    if (!this.deshabilitado()) this.presionado.emit(this.texto());
  }
}
