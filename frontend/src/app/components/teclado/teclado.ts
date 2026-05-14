import {
  Component,
  ElementRef,
  HostListener,
  input,
  output,
  signal,
  ViewChild,
} from '@angular/core';
import { Boton } from '../boton/boton';
import { CommonModule } from '@angular/common';
import { BotonAtras } from '../boton-atras/boton-atras';

@Component({
  selector: 'app-teclado',
  standalone: true,
  imports: [Boton, BotonAtras, CommonModule],
  templateUrl: './teclado.html',
  styleUrl: './teclado.css',
})
export class Teclado {
  protected readonly textoInterno = signal('');
  protected readonly textoExterno = signal('');

  private readonly recienSeleccionado = signal(false);
  private readonly inputActivo = signal<HTMLInputElement | null>(null);

  mostrarInput = input<boolean>(true);
  rutaAtras = input<string>('/');
  onOk = output<string>();

  @ViewChild('miInput') inputInterno!: ElementRef<HTMLInputElement>;
  teclas = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', 'OK'];

  @HostListener('window:focusin', ['$event'])
  onFocusIn(event: FocusEvent) {
    const target = event.target as HTMLInputElement;
    const esInputInterno = target === this.inputInterno?.nativeElement;

    if (target instanceof HTMLInputElement && !esInputInterno) {
      this.inputActivo.set(target);
      this.textoExterno.set(target.value);
      this.recienSeleccionado.set(true);

      setTimeout(() => target.select(), 50);
    }
  }

  @HostListener('window:keydown', ['$event'])
  handleKeyboardEvent(event: KeyboardEvent) {
    const activo = document.activeElement;
    const enOtroInput =
      activo instanceof HTMLInputElement ||
      activo instanceof HTMLTextAreaElement ||
      activo instanceof HTMLSelectElement;

    const acciones: Record<string, string> = { Enter: 'OK' };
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

  gestionarPresion(tecla: string) {
    const externo = this.inputActivo();
    const esFocoExterno = externo && document.activeElement === externo;

    if (tecla === 'OK') {
      this.onOk.emit(this.textoInterno());
      if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
      this.limpiar();
      return;
    }

    if (esFocoExterno) {
      this.textoExterno.update((s) => {
        if (tecla === 'C') return s.slice(0, -1);

        if (this.recienSeleccionado()) {
          this.recienSeleccionado.set(false);
          return tecla;
        }
        return s + tecla;
      });

      externo.value = this.textoExterno();
      externo.dispatchEvent(new Event('input', { bubbles: true }));
      externo.focus();
    } else {
      this.textoInterno.update((s) => (tecla === 'C' ? s.slice(0, -1) : s + tecla));
      const interno = this.inputInterno?.nativeElement;
      if (interno) {
        interno.value = this.textoInterno();

        if (this.textoInterno().length > 0) {
          setTimeout(() => {
            interno.focus();
          }, 0);
        }
      }
    }
    this.verificarDesenfoque();
  }

  limpiar() {
    this.textoInterno.set('');
    this.textoExterno.set('');

    const target =
      document.activeElement === this.inputActivo()
        ? this.inputActivo()
        : this.inputInterno?.nativeElement;

    if (target) {
      target.value = '';
      target.dispatchEvent(new Event('input', { bubbles: true }));
    }
    this.verificarDesenfoque();
  }

  private verificarDesenfoque() {
    setTimeout(() => {
      if (this.textoInterno().length === 0 && this.inputInterno)
        this.inputInterno.nativeElement.blur();
    }, 0);
  }

  actualizarInputInterno(event: Event) {
    const el = event.target as HTMLInputElement;
    this.textoInterno.set(el.value);
    this.recienSeleccionado.set(false);
    this.verificarDesenfoque();
  }
}
