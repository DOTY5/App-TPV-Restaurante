import { Component, EventEmitter, Input, Output } from '@angular/core';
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
  @Input() diaActual = new Date().getDate();
  @Input() anioActual = new Date().getFullYear();
  @Input() mesActual = String(new Date().getMonth() + 1).padStart(2, '0');
  @Input() hora = 12;
  @Input() minuto = 0;

  @Input() config = {
    verCalendario: true,
    verTiempo: true,
    verMes: true,
    verAnio: true,
  };
  @Input() flechas: boolean = true;

  @Output() seleccionar = new EventEmitter<string>();

  @Output() navegar = new EventEmitter<number>();
  @Output() navegarMes = new EventEmitter<number>();
  @Output() navegarAnio = new EventEmitter<number>();

  isOpen = false;

  readonly meses = Array.from({ length: 12 }, (_, i) => ({
    valor: String(i + 1).padStart(2, '0'),
    nombre: new Intl.DateTimeFormat('es-ES', { month: 'long' })
      .format(new Date(2024, i, 1))
      .replace(/^\w/, (c) => c.toUpperCase()),
  }));

  get nombreMesActual(): string {
    const index = parseInt(this.mesActual, 10) - 1;
    return this.meses[index]?.nombre || '';
  }

  private emitirFechaCompleta() {
    const f = new Date(
      this.anioActual,
      parseInt(this.mesActual, 10) - 1,
      this.diaActual,
      this.hora,
      this.minuto,
    );

    // Formato compatible con H2: YYYY-MM-DD HH:mm:ss
    const pad = (n: number) => n.toString().padStart(2, '0');

    const fechaSQL = `${f.getFullYear()}-${pad(f.getMonth() + 1)}-${pad(f.getDate())} ${pad(f.getHours())}:${pad(f.getMinutes())}:00`;

    this.seleccionar.emit(fechaSQL);
  }

  seleccionarDia(d: number) {
    this.diaActual = d;
    this.emitirFechaCompleta();
  }

  ajustarHora(delta: number) {
    this.hora = (this.hora + delta + 24) % 24;
    this.emitirFechaCompleta();
  }

  ajustarMinuto(delta: number) {
    this.minuto = (this.minuto + delta + 60) % 60;
    this.emitirFechaCompleta();
  }

  cambiarMes(delta: number) {
    this.navegarMes.emit(delta);
  }
  cambiarAnio(delta: number) {
    this.navegarAnio.emit(delta);
  }
}
