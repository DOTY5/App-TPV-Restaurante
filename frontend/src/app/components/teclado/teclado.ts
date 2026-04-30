import {
  Component,
  ElementRef,
  HostListener,
  inject,
  output,
  signal,
  ViewChild,
} from '@angular/core';
import { Boton } from '../boton/boton';
import { Location } from '@angular/common';
import { BotonAtras } from '../boton-atras/boton-atras';

@Component({
  selector: 'app-teclado',
  imports: [Boton, BotonAtras],
  templateUrl: './teclado.html',
  styleUrl: './teclado.css',
})
export class Teclado {
  protected readonly texto = signal('');
  private location = inject(Location);

  onOk = output<string>();

  @ViewChild('miInput') inputElement!: ElementRef<HTMLInputElement>;
  teclas = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', 'OK'];

  @HostListener('window:keydown', ['$event'])
  handleKeyboardEvent(event: KeyboardEvent) {
    const activo = document.activeElement;

    const enOtroInput =
      activo instanceof HTMLInputElement ||
      activo instanceof HTMLTextAreaElement ||
      activo instanceof HTMLSelectElement;

    const acciones: Record<string, string> = {
      Enter: 'OK',
      c: 'C',
      C: 'C',
    };

    const tecla = event.key;
    const esNumero = /^\d$/.test(tecla);
    const accion = acciones[tecla];

    if ((esNumero && !enOtroInput) || accion) {
      event.preventDefault();
      this.gestionarPresion(accion || tecla);
    } else if (tecla === 'Escape') {
      event.preventDefault();
      this.limpiar();
    }
  }

  limpiar() {
    this.texto.set('');
    this.verificarDesenfoque();
  }

  gestionarPresion(tecla: string) {
    if (tecla !== 'C' || this.texto().length > 0) this.inputElement.nativeElement.focus();

    if (tecla === 'C') {
      this.texto.update((s) => s.slice(0, -1));
    } else if (tecla === 'OK') {
      // Emitimos el valor y luego limpiamos
      this.onOk.emit(this.texto());
      this.limpiar();
    } else {
      this.texto.update((s) => s + tecla);
    }

    this.verificarDesenfoque();
  }

  private verificarDesenfoque() {
    setTimeout(() => {
      if (this.texto().length === 0 && this.inputElement) {
        this.inputElement.nativeElement.blur();
        if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
      }
    }, 0);
  }

  actualizarDesdeInput(event: Event) {
    const el = event.target as HTMLInputElement;
    this.texto.set(el.value);
    if (el.value.length === 0) el.blur();
  }
}
