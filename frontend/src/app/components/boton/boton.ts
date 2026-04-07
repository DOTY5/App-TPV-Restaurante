import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-boton',
  imports: [],
  templateUrl: './boton.html',
  styleUrl: './boton.css',
})
export class Boton {
  texto = input.required<string>();
  color = input<string>('btn-primary');

  click = output<void>();

  onClick() {
    this.click.emit();
  }
}
