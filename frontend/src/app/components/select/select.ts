import { Component, ElementRef, EventEmitter, Input, Output, ViewChild } from '@angular/core';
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
  @Input() flechas: boolean = false;

  @Output() cambioValor = new EventEmitter<any>();
  @Output() flechaClick = new EventEmitter<number>();

  @ViewChild('btnTrigger') btnTrigger!: ElementRef<HTMLButtonElement>;

  isOpen = false;

  obtenerEtiqueta(item: any): string {
    if (item === null || item === undefined) return '';

    if (typeof item === 'object')
      return item.nombre ?? item.label ?? item.valor ?? JSON.stringify(item);

    return item.toString();
  }

  seleccionar(item: any) {
    const valor = item.id !== undefined ? item.id : item.valor !== undefined ? item.valor : item;

    this.cambioValor.emit(valor);
    this.isOpen = false;
  }

  public focus() {
    if (this.btnTrigger) this.btnTrigger.nativeElement.focus();
  }
}
