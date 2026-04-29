import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OverlayModule } from '@angular/cdk/overlay';
import { ScrollingModule } from '@angular/cdk/scrolling';

@Component({
  selector: 'app-select',
  standalone: true,
  imports: [CommonModule, OverlayModule, ScrollingModule],
  templateUrl: './select.html',
})
export class Select {
  @Input() items: any[] = [];
  @Input() seleccionado: any;
  @Input() etiquetaSeleccionada: string = '';
  @Input() ancho: string = '140px';
  @Input() flechas: boolean = true;

  @Output() cambioValor = new EventEmitter<any>();
  @Output() flechaClick = new EventEmitter<number>();

  isOpen = false;

  seleccionar(item: any) {
    const valor = item.valor !== undefined ? item.valor : item;
    this.cambioValor.emit(valor);
    this.isOpen = false;
  }
}
