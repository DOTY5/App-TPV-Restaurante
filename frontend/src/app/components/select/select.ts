import {
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  inject,
  Input,
  Output,
  ViewChild,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ConnectedPosition, OverlayModule, ScrollStrategyOptions } from '@angular/cdk/overlay';
import { CdkVirtualScrollViewport, ScrollingModule } from '@angular/cdk/scrolling';

@Component({
  selector: 'app-select',
  standalone: true,
  imports: [CommonModule, OverlayModule, ScrollingModule],
  templateUrl: './select.html',
})
export class Select {
  private scrollOptions = inject(ScrollStrategyOptions);

  @Input() items: any[] = [];
  @Input() seleccionado: any;
  @Input() etiquetaSeleccionada: string = '';
  @Input() ancho: string = '140px';
  @Input() flechas: boolean = false;

  @Output() cambioValor = new EventEmitter<any>();
  @Output() flechaClick = new EventEmitter<number>();

  @ViewChild('btnTrigger') btnTrigger!: ElementRef<HTMLButtonElement>;
  @ViewChild(CdkVirtualScrollViewport) viewport!: CdkVirtualScrollViewport;

  isOpen = false;
  desplegarHaciaArriba = false;

  @HostListener('window:keydown', ['$event'])
  manejarTeclado(event: KeyboardEvent) {
    if (!this.isOpen || this.items.length === 0) return;

    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      this.moverSeleccion(event.key === 'ArrowDown' ? 1 : -1);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const itemActual = this.items.find((item) => this.obtenerValor(item) === this.seleccionado);
      if (itemActual) this.seleccionar(itemActual);
    } else if (event.key === 'Escape') {
      this.isOpen = false;
      this.focus();
    }
  }

  obtenerEtiqueta(item: any): string {
    if (item === null || item === undefined) return '';
    if (typeof item === 'object')
      return item.nombre ?? item.label ?? item.valor ?? JSON.stringify(item);
    return item.toString();
  }

  seleccionar(item: any) {
    const valor = this.obtenerValor(item);
    this.cambioValor.emit(valor);
    this.isOpen = false;

    if (this.btnTrigger) this.btnTrigger.nativeElement.blur();
  }

  public focus() {
    if (this.btnTrigger) this.btnTrigger.nativeElement.focus();
  }

  toggleMenu() {
    this.isOpen = !this.isOpen;

    if (this.isOpen && this.btnTrigger) {
      const rect = this.btnTrigger.nativeElement.getBoundingClientRect();
      const miMitadPantalla = window.innerHeight / 2;

      this.desplegarHaciaArriba = rect.top > miMitadPantalla;
    }
  }

  private moverSeleccion(direccion: number) {
    const indiceActual = this.items.findIndex(
      (item) => this.obtenerValor(item) === this.seleccionado,
    );

    let nuevoIndice = indiceActual + direccion;
    if (nuevoIndice < 0) nuevoIndice = this.items.length - 1;
    if (nuevoIndice >= this.items.length) nuevoIndice = 0;

    const nuevoItem = this.items[nuevoIndice];
    const nuevoValor = this.obtenerValor(nuevoItem);

    this.seleccionado = nuevoValor;
    this.cambioValor.emit(nuevoValor);

    this.viewport.scrollToIndex(nuevoIndice, 'smooth');
  }

  private ajustarScrollAlSeleccionado() {
    if (!this.viewport) return;
    const indice = this.items.findIndex((item) => this.obtenerValor(item) === this.seleccionado);
    if (indice !== -1) {
      this.viewport.scrollToIndex(indice);
    }
  }

  private obtenerValor(item: any): any {
    if (item === null || item === undefined) return null;
    return item.id !== undefined ? item.id : item.valor !== undefined ? item.valor : item;
  }
}
