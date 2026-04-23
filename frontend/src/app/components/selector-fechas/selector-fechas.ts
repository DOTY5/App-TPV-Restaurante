import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { OverlayModule } from '@angular/cdk/overlay';
import { CdkVirtualScrollViewport, ScrollingModule } from '@angular/cdk/scrolling';

@Component({
  selector: 'app-selector-fechas',
  standalone: true,
  imports: [CommonModule, OverlayModule, ScrollingModule],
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
  textoDia: string = '';

  @Input() mesActual = String(new Date().getMonth() + 1).padStart(2, '0');
  meses = Array.from({ length: 12 }, (_, i) => ({
    valor: String(i + 1).padStart(2, '0'),
    nombre: new Intl.DateTimeFormat('es-ES', { month: 'long' })
      .format(new Date(2024, i, 1))
      .replace(/^\w/, (c) => c.toUpperCase()),
  }));

  @Input() anioActual = new Date().getFullYear();
  anios: number[] = [];

  @ViewChild(CdkVirtualScrollViewport) viewport?: CdkVirtualScrollViewport;

  isDiaOpen = false;
  isAnioOpen = false;

  ngOnInit(): void {
    this.generarAniosDinamicos();
    this.actualizarCalendario();
    this.textoDia = `Día ${this.diaActual}`;
    this.notificarCambio();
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
    const ultimoDia = new Date(this.anioActual, Number(this.mesActual), 0).getDate();
    if (this.diaActual > ultimoDia) {
      this.diaActual = ultimoDia;
      this.textoDia = `Día ${this.diaActual}`;
    }

    let primerDiaSemana = new Date(this.anioActual, Number(this.mesActual) - 1, 1).getDay();
    primerDiaSemana = primerDiaSemana === 0 ? 6 : primerDiaSemana - 1;

    const dias = Array.from({ length: ultimoDia }, (_, i) => i + 1);
    const huecos = Array(primerDiaSemana).fill(null);
    this.diasDelMes = [...huecos, ...dias];
  }

  navegarDia(delta: number) {
    const fecha = new Date(this.anioActual, Number(this.mesActual) - 1, this.diaActual);
    fecha.setDate(fecha.getDate() + delta);
    this.anioActual = fecha.getFullYear();
    this.mesActual = String(fecha.getMonth() + 1).padStart(2, '0');
    this.diaActual = fecha.getDate();
    this.textoDia = `Día ${this.diaActual}`;
    this.generarAniosDinamicos();
    this.actualizarCalendario();
    this.notificarCambio();
  }

  navegarMes(delta: number) {
    let mesN = Number(this.mesActual) + delta;
    if (mesN > 12) {
      mesN = 1;
      this.anioActual++;
    } else if (mesN < 1) {
      mesN = 12;
      this.anioActual--;
    }
    this.mesActual = String(mesN).padStart(2, '0');
    this.generarAniosDinamicos();
    this.actualizarCalendario();
    this.notificarCambio();
  }

  cambiarDia(d: number) {
    this.diaActual = d;
    this.textoDia = `Día ${d}`;
    this.isDiaOpen = false;
    this.notificarCambio();
  }

  cambiarMes(m: string) {
    this.mesActual = m;
    this.actualizarCalendario();
    this.notificarCambio();
  }

  cambiarAnio(delta: number) {
    this.anioActual += delta;
    this.generarAniosDinamicos();
    this.actualizarCalendario();
    this.notificarCambio();
  }

  seleccionarAnio(a: number) {
    this.anioActual = a;
    this.isAnioOpen = false;
    this.generarAniosDinamicos();
    this.actualizarCalendario();
    this.notificarCambio();
  }

  resetHoy() {
    const hoy = new Date();
    this.anioActual = hoy.getFullYear();
    this.mesActual = String(hoy.getMonth() + 1).padStart(2, '0');
    this.diaActual = hoy.getDate();
    this.textoDia = `Día ${this.diaActual}`;
    this.generarAniosDinamicos();
    this.actualizarCalendario();
    this.notificarCambio();
  }

  abrirAnio() {
    this.isAnioOpen = !this.isAnioOpen;

    if (this.isAnioOpen) {
      const index = this.anios.indexOf(this.anioActual);

      setTimeout(() => {
        if (this.viewport) this.viewport.scrollToIndex(index - 2);
      }, 10);
    }
  }
}
