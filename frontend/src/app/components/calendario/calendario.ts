import { Component, EventEmitter, Input, Output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OverlayModule } from '@angular/cdk/overlay';

@Component({
  selector: 'app-calendario',
  standalone: true,
  imports: [CommonModule, OverlayModule],
  templateUrl: './calendario.html',
  styleUrl: './calendario.css',
})
export class Calendario {
  @Input() dias: (number | null)[] = [];
  @Input() diaActual = 0;
  @Input() anioActual = new Date().getFullYear();
  @Input() mesActual = String(new Date().getMonth() + 1).padStart(2, '0');
  @Input() hora = 12;
  @Input() minuto = 0;

  @Input() ancho: string = '140px';
  @Input() offsetX: number = -50;

  @Input() config = {
    verCalendario: true,
    verTiempo: true,
    verMes: true,
    verAnio: true,
  };
  @Input() flechas: boolean = true;

  @Output() seleccionar = new EventEmitter<number>();
  @Output() navegar = new EventEmitter<number>();
  @Output() navegarMes = new EventEmitter<number>();
  @Output() navegarAnio = new EventEmitter<number>();
  @Output() tiempoCambiado = new EventEmitter<{ hora: number; minuto: number }>();
  @Output() fechaSeleccionada = new EventEmitter<string>();

  isOpen = signal(false);

  readonly meses = Array.from({ length: 12 }, (_, i) => ({
    nombre: new Intl.DateTimeFormat('es-ES', { month: 'long' })
      .format(new Date(2024, i, 1))
      .replace(/^\w/, (c) => c.toUpperCase()),
  }));

  get nombreMesActual(): string {
    const index = parseInt(this.mesActual, 10) - 1;
    return this.meses[index]?.nombre || '';
  }

  // Método centralizado para emitir el formato SQL YYYY-MM-DD HH:mm:ss
  private emitirFechaSQL() {
    const pad = (n: any) => String(n).padStart(2, '0');
    const fechaSQL = `${this.anioActual}-${pad(this.mesActual)}-${pad(this.diaActual)} ${pad(this.hora)}:${pad(this.minuto)}:00`;
    this.fechaSeleccionada.emit(fechaSQL);
  }

  onInputChange(tipo: 'h' | 'm', event: Event) {
    const el = event.target as HTMLInputElement;
    let val = parseInt(el.value, 10);

    if (isNaN(val)) val = 0;

    if (tipo === 'h') {
      this.hora = Math.max(0, Math.min(23, val));
      el.value = String(this.hora).padStart(2, '0');
    } else {
      this.minuto = Math.max(0, Math.min(59, val));
      el.value = String(this.minuto).padStart(2, '0');
    }

    this.tiempoCambiado.emit({ hora: this.hora, minuto: this.minuto });
    this.emitirFechaSQL();
  }

  ajustar(tipo: 'h' | 'm', delta: number) {
    if (tipo === 'h') this.hora = (this.hora + delta + 24) % 24;
    else this.minuto = (this.minuto + delta + 60) % 60;

    this.tiempoCambiado.emit({ hora: this.hora, minuto: this.minuto });
    this.emitirFechaSQL();
  }

  seleccionarDia(d: number) {
    this.diaActual = d;
    this.seleccionar.emit(d);
    this.emitirFechaSQL();
    this.isOpen.set(false);
  }
}
