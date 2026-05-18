import {
  Component,
  ElementRef,
  EventEmitter,
  Input,
  Output,
  ViewChild,
  signal,
  computed,
  effect,
  OnInit,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { OverlayModule } from '@angular/cdk/overlay';
import { ScrollingModule } from '@angular/cdk/scrolling';

@Component({
  selector: 'app-buscador',
  standalone: true,
  imports: [CommonModule, OverlayModule, ScrollingModule],
  templateUrl: './buscador.html',
})
export class Buscador implements OnInit {
  @Input({ required: true }) items: any[] = [];
  @Input() seleccionado: any;
  @Input() etiquetaSeleccionada: string = '';
  @Input() ancho: string = '100%';
  @Input() placeholder: string = 'Escriba para buscar...';

  @Output() cambioValor = new EventEmitter<any>();
  @Output() textoCambiado = new EventEmitter<string>();

  @ViewChild('inputRef') inputRef!: ElementRef<HTMLInputElement>;

  isOpen = signal(false);
  filtro = signal('');

  constructor() {
    effect(() => {
      if (this.etiquetaSeleccionada && !this.filtro()) {
        this.filtro.set(this.etiquetaSeleccionada);
      }
    });
  }

  ngOnInit() {
    if (this.etiquetaSeleccionada) {
      this.filtro.set(this.etiquetaSeleccionada);
    }
  }

  obtenerEtiqueta(item: any): string {
    if (!item) return '';
    if (typeof item === 'object') return item.nombre ?? item.label ?? item.valor ?? '';
    return item.toString();
  }

  itemsFiltrados = computed(() => {
    const term = this.filtro().toLowerCase().trim();
    if (!term) return this.items;
    return this.items.filter((item) => this.obtenerEtiqueta(item).toLowerCase().includes(term));
  });

  onFocus() {
    this.inputRef.nativeElement.select();

    this.filtro.set('');
    this.isOpen.set(true);
  }

  onInput(event: Event) {
    const val = (event.target as HTMLInputElement).value;
    this.filtro.set(val);
    this.textoCambiado.emit(val);
    this.isOpen.set(true);
  }

  seleccionar(item: any) {
    const valor = item.id ?? item.direccionId ?? item.valor ?? item;
    const etiqueta = this.obtenerEtiqueta(item);

    this.filtro.set(etiqueta);
    this.cambioValor.emit(valor);
    this.isOpen.set(false);
  }
}
