import { Component, inject, OnInit } from '@angular/core';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { VentaDto } from '../ventaDto';
import { CommonModule } from '@angular/common';
import { VentaService } from '../venta-service';

@Component({
  selector: 'app-dia',
  imports: [ScrollingModule, CommonModule],
  templateUrl: './dia.html',
  styleUrl: './dia.css',
})
export class Dia implements OnInit {
  public service = inject(VentaService);

  diaActual: number | string = new Date().getDate();
  diasDelMes = Array.from({ length: 31 }, (_, i) => i + 1);
  textoDia: string = `Día ${new Date().getDate()}`;

  mesActual = String(new Date().getMonth() + 1).padStart(2, '0');
  meses = Array.from({ length: 12 }, (_, i) => ({
    valor: String(i + 1).padStart(2, '0'),
    nombre: new Intl.DateTimeFormat('es-ES', { month: 'long' })
      .format(new Date(2024, i, 1))
      .replace(/^\w/, (c) => c.toUpperCase()),
  }));

  anioActual = new Date().getFullYear();
  anios: number[] = [];

  ngOnInit(): void {
    this.generarAniosDinamicos();
    this.filtrarHoy();
  }

  getEtiqueta(venta: VentaDto): string {
    const tipo = venta.tipoServicio;

    if (tipo === 'DOMICILIO') {
      const telf = venta.referenciaId?.toString() || '';
      return `${telf.substring(0, 3)} ${telf.substring(3, 6)} ${telf.substring(6, 9)}`.trim();
    }
    const formato = tipo.charAt(0).toUpperCase() + tipo.substring(1).toLowerCase();

    return `${formato} ${venta.referenciaId}`;
  }

  generarAniosDinamicos() {
    const rango = 10;
    const inicio = this.anioActual + rango;
    const cantidad = rango * 2 + 1;

    this.anios = Array.from({ length: cantidad }, (_, i) => inicio - i);
  }

  navegarDia(delta: number) {
    const fecha = new Date(this.anioActual, Number(this.mesActual) - 1, Number(this.diaActual));

    fecha.setDate(fecha.getDate() + delta);

    this.anioActual = fecha.getFullYear();
    this.mesActual = String(fecha.getMonth() + 1).padStart(2, '0');
    this.diaActual = fecha.getDate();
    this.textoDia = `Día ${this.diaActual}`;

    this.actualizarCalendario();
    this.aplicarFiltro();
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
    this.aplicarFiltro();
  }

  actualizarCalendario() {
    const ultimoDia = new Date(this.anioActual, Number(this.mesActual), 0).getDate();

    let primerDiaSemana = new Date(this.anioActual, Number(this.mesActual) - 1, 1).getDay();

    primerDiaSemana = primerDiaSemana === 0 ? 6 : primerDiaSemana - 1;

    const dias = Array.from({ length: ultimoDia }, (_, i) => i + 1);
    const huecos = Array(primerDiaSemana).fill(null);

    this.diasDelMes = [...huecos, ...dias];
  }

  cambiarDia(nuevoDia: number) {
    this.diaActual = nuevoDia;
    this.textoDia = `Día ${nuevoDia}`;
    this.aplicarFiltro();
  }

  cambiarMes(nuevoMes: string) {
    this.mesActual = nuevoMes;
    this.actualizarCalendario();
    this.aplicarFiltro();
  }

  cambiarAnio(delta: number) {
    this.anioActual += delta;
    this.actualizarCalendario();
    this.aplicarFiltro();
  }

  seleccionarAnio(nuevoAnio: string | number) {
    this.anioActual = Number(nuevoAnio);
    this.generarAniosDinamicos();
    this.actualizarCalendario();
    this.aplicarFiltro();
  }

  centrarAnio(contenedor: HTMLElement) {
    setTimeout(() => {
      const activo = contenedor.querySelector('.active') as HTMLElement;
      if (activo) {
        const posicion = activo.offsetTop - contenedor.clientHeight / 2 + activo.clientHeight / 2;
        contenedor.scrollTo({ top: posicion, behavior: 'smooth' });
      }
    }, 100);
  }

  filtrarHoy(): void {
    const hoy = new Date();

    this.anioActual = hoy.getFullYear();
    this.mesActual = String(hoy.getMonth() + 1).padStart(2, '0');
    this.diaActual = hoy.getDate();
    this.textoDia = `Día ${this.diaActual}`;

    this.generarAniosDinamicos();
    this.actualizarCalendario();
    this.service.getDia().subscribe((data) => this.service.datos.set(data));
  }

  private aplicarFiltro() {
    const fecha = `${this.anioActual}-${this.mesActual}-${String(this.diaActual).padStart(2, '0')}`;
    this.service.filtrarPorFecha(fecha)?.subscribe((data) => this.service.datos.set(data));
  }
}
