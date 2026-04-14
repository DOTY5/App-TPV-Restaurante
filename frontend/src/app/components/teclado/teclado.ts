import { Component, ElementRef, HostListener, inject, signal, ViewChild } from '@angular/core';
import { Boton } from '../boton/boton';
import { Location } from '@angular/common';

@Component({
  selector: 'app-teclado',
  imports: [Boton],
  templateUrl: './teclado.html',
  styleUrl: './teclado.css',
})
export class Teclado {
  protected readonly texto = signal('');
  private location = inject(Location);

  @ViewChild('miInput') inputElement!: ElementRef<HTMLInputElement>;
  teclas = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', 'OK'];

  limpiar() {
    this.texto.set('');
  }

  cobrar() {}

  gestionarPresion(tecla: string) {
    this.inputElement.nativeElement.focus();

    if (tecla === 'C') {
      this.texto.update((s) => s.slice(0, -1));
    } else if (tecla === 'OK') {
      console.log('Finalizado:', this.texto());
    } else {
      this.texto.update((s) => s + tecla);
    }

    if (this.texto().length === 0) this.inputElement.nativeElement.blur();
  }

  @HostListener('window:keydown', ['$event'])
  handleKeyboardEvent(event: KeyboardEvent) {
    const acciones: Record<string, string> = {
      Enter: 'OK',
      Backspace: 'C',
      c: 'C',
      C: 'C',
    };

    const tecla = event.key;
    const esNumero = /^\d$/.test(tecla);
    const accion = acciones[tecla];

    if (esNumero || accion || tecla === 'Escape') {
      event.preventDefault();

      if (esNumero || accion) {
        this.gestionarPresion(accion || tecla);
      } else if (tecla === 'Escape') {
        this.texto() === '' ? this.location.back() : this.limpiar();
        this.inputElement.nativeElement.blur();
      }
    }
  }
}
/**
   * import { DragDropModule } from '@angular/cdk/drag-drop';
<div cdkDropList (cdkDropListDropped)="drop($event)">
  <div *ngFor="let item of items" cdkDrag>{{item}}</div>
</div>


import { ScrollingModule } from '@angular/cdk/scrolling';
<cdk-virtual-scroll-viewport itemSize="50" class="mi-contenedor">
  <div *cdkVirtualFor="let item of listaGigante">{{item}}</div>
</cdk-virtual-scroll-viewport>


import { OverlayModule } from '@angular/cdk/overlay';

   */
