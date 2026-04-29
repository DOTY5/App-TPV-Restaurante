import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Calendario } from '../calendario/calendario';
import { Select } from '../select/select';

@Component({
  selector: 'app-selector-fechas',
  standalone: true,
  imports: [CommonModule, Calendario, Select], // Limpiamos imports
  templateUrl: './selector-fechas.html',
  styleUrl: './selector-fechas.css',
})
export class SelectorFechas implements OnInit {
  @Input() verDia = true;
  @Input() verMes = true;
  @Input() verAnio = true;

  @Output() cambioFecha = new EventEmitter<{ anio: number; mes: string; dia: number }>();

  @Input() diaActual: number = new Date().getDate();
  diasDelMes: (number | null)[] = [];

  @Input() mesActual = String(new Date().getMonth() + 1).padStart(2, '0');
  meses = Array.from({ length: 12 }, (_, i) => ({
    valor: String(i + 1).padStart(2, '0'),
    nombre: new Intl.DateTimeFormat('es-ES', { month: 'long' })
      .format(new Date(2024, i, 1))
      .replace(/^\w/, (c) => c.toUpperCase()),
  }));

  @Input() anioActual = new Date().getFullYear();
  anios: number[] = [];

  isDiaOpen = false;

  ngOnInit(): void {
    this.refresh();
  }

  private refresh(notificar = true) {
    this.generarAniosDinamicos();
    this.actualizarCalendario();
    if (notificar) this.notificarCambio();
  }

  notificarCambio() {
    this.cambioFecha.emit({ anio: this.anioActual, mes: this.mesActual, dia: this.diaActual });
  }

  generarAniosDinamicos() {
    const rango = 10;
    const inicio = this.anioActual + rango;
    this.anios = Array.from({ length: rango * 2 + 1 }, (_, i) => inicio - i);
  }

  actualizarCalendario() {
    const numMes = Number(this.mesActual);
    const ultimoDia = new Date(this.anioActual, numMes, 0).getDate();

    if (this.diaActual > ultimoDia) this.diaActual = ultimoDia;

    let primerDiaSemana = new Date(this.anioActual, numMes - 1, 1).getDay();
    primerDiaSemana = primerDiaSemana === 0 ? 6 : primerDiaSemana - 1;

    this.diasDelMes = [
      ...Array(primerDiaSemana).fill(null),
      ...Array.from({ length: ultimoDia }, (_, i) => i + 1),
    ];
  }

  navegarDia(delta: number) {
    const fecha = new Date(this.anioActual, Number(this.mesActual) - 1, this.diaActual);
    fecha.setDate(fecha.getDate() + delta);
    this.anioActual = fecha.getFullYear();
    this.mesActual = String(fecha.getMonth() + 1).padStart(2, '0');
    this.diaActual = fecha.getDate();
    this.refresh();
  }

  navegarMes(delta: number) {
    const fecha = new Date(this.anioActual, Number(this.mesActual) - 1 + delta, 1);
    this.anioActual = fecha.getFullYear();
    this.mesActual = String(fecha.getMonth() + 1).padStart(2, '0');
    this.refresh();
  }

  cambiarDia(d: any) {
    const diaSeleccionado = typeof d === 'string' ? new Date(d).getDate() : d;

    this.diaActual = diaSeleccionado;
    this.isDiaOpen = false;
    this.refresh();
  }

  cambiarMes(m: string) {
    this.mesActual = m;
    this.refresh();
  }

  cambiarAnio(delta: number) {
    this.anioActual += delta;
    this.refresh();
  }

  seleccionarAnio(a: number) {
    this.anioActual = a;
    this.refresh();
  }

  resetHoy(notificar = true) {
    const hoy = new Date();
    this.anioActual = hoy.getFullYear();
    this.mesActual = String(hoy.getMonth() + 1).padStart(2, '0');
    this.diaActual = hoy.getDate();
    this.refresh(notificar);
  }
}
