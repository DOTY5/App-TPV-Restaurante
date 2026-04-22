import { ScrollingModule } from '@angular/cdk/scrolling';
import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { VentaService } from '../venta-service';
import { ResumenVentaDto, VentaDto } from '../ventaDto';

@Component({
  selector: 'app-mes',
  imports: [CommonModule, ScrollingModule],
  templateUrl: './mes.html',
  styleUrl: './mes.css',
})
export class Mes implements OnInit {
  public service = inject(VentaService);

  mesActual = String(new Date().getMonth() + 1).padStart(2, '0');
  meses = Array.from({ length: 12 }, (_, i) => ({
    valor: String(i + 1).padStart(2, '0'),
    nombre: new Intl.DateTimeFormat('es-ES', { month: 'long' })
      .format(new Date(2024, i, 1))
      .replace(/^\w/, (c) => c.toUpperCase()),
  }));

  anioActual = new Date().getFullYear();
  anios: number[] = [];

  ngOnInit() {
    this.generarAniosDinamicos();
    this.filtrarMes();
  }

  generarAniosDinamicos() {
    const rango = 10;
    const inicio = this.anioActual + rango;
    const cantidad = rango * 2 + 1;

    this.anios = Array.from({ length: cantidad }, (_, i) => inicio - i);
  }

  cambiarAnio(delta: number) {
    this.anioActual += delta;
    this.generarAniosDinamicos();
    this.cargarResumen();
  }

  seleccionarAnio(nuevoAnio: string | number) {
    this.anioActual = Number(nuevoAnio);
    this.generarAniosDinamicos();
    this.cargarResumen();
  }

  cambiarMes(nuevoMes: string) {
    this.mesActual = nuevoMes;
    this.cargarResumen();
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
    this.cargarResumen();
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

  filtrarMes() {
    const hoy = new Date();

    this.anioActual = hoy.getFullYear();
    this.mesActual = String(hoy.getMonth() + 1).padStart(2, '0');

    this.generarAniosDinamicos();

    this.service.getMes().subscribe((data) => {
      const datosAgrupados = this.procesarVentas(data);
      this.service.datos.set(datosAgrupados);
    });
  }

  cargarHistorial() {
    this.service.findHistorial().subscribe((data) => {
      this.service.datos.set(this.procesarVentas(data));
    });
  }

  cargarResumen() {
    const fechaBusqueda = `${this.anioActual}-${this.mesActual}-01`;
    this.service.filtrarPorMes(fechaBusqueda)?.subscribe((data) => {
      const datosAgrupados = this.procesarVentas(data);
      this.service.datos.set(datosAgrupados);
    });
  }

  private procesarVentas(ventas: VentaDto[]): ResumenVentaDto[] {
    const mapa = new Map<string, ResumenVentaDto>();

    ventas.forEach((v) => {
      if (!v.fechaEmision) return;
      const fecha = v.fechaEmision.split('T')[0];

      // Si no existe la fecha, creamos el objeto base
      const item = mapa.get(fecha) || {
        fecha,
        totalEfectivo: 0,
        totalTarjeta: 0,
        totalOtro: 0,
        totalPagado: 0,
        totalBruto: 0,
        cantidadTickets: 0,
      };

      // Sumamos los valores (simplificado)
      item.totalEfectivo += v.pagoEfectivo ?? 0;
      item.totalTarjeta += v.pagoTarjeta ?? 0;
      item.totalOtro += v.pagoOtro ?? 0;
      item.totalPagado += v.montoTotalPagado ?? 0;
      item.totalBruto += v.montoTotalBruto ?? 0;
      item.cantidadTickets++;

      mapa.set(fecha, item);
    });

    return Array.from(mapa.values()).sort((a, b) => b.fecha.localeCompare(a.fecha));
  }
}
