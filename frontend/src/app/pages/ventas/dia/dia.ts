import { Component, inject, OnInit, signal } from '@angular/core';
import { Ventas } from '../ventas';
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

  diasDelMes = Array.from({ length: 31 }, (_, i) => i + 1);
  dia: number | string = new Date().getDate();
  anioActual = new Date().getFullYear();
  textoBotonDia: string = `Día ${new Date().getDate()}`;

  mesActual = String(new Date().getMonth() + 1).padStart(2, '0');
  meses = [
    { valor: '01', nombre: 'Enero' },
    { valor: '02', nombre: 'Febrero' },
    { valor: '03', nombre: 'Marzo' },
    { valor: '04', nombre: 'Abril' },
    { valor: '05', nombre: 'Mayo' },
    { valor: '06', nombre: 'Junio' },
    { valor: '07', nombre: 'Julio' },
    { valor: '08', nombre: 'Agosto' },
    { valor: '09', nombre: 'Septiembre' },
    { valor: '10', nombre: 'Octubre' },
    { valor: '11', nombre: 'Noviembre' },
    { valor: '12', nombre: 'Diciembre' },
  ];

  ngOnInit(): void {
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

  navegarDia(delta: number) {
    const fecha = new Date(this.anioActual, Number(this.mesActual) - 1, Number(this.dia));

    fecha.setDate(fecha.getDate() + delta);

    this.anioActual = fecha.getFullYear();
    this.mesActual = String(fecha.getMonth() + 1).padStart(2, '0');
    this.dia = fecha.getDate();
    this.textoBotonDia = `Día ${this.dia}`;

    this.aplicarFiltro();
  }

  cambiarDia(nuevoDia: number) {
    this.dia = nuevoDia;
    this.textoBotonDia = `Día ${nuevoDia}`;
    this.aplicarFiltro();
  }

  cambiarAnio(delta: number) {
    this.anioActual += delta;
    this.aplicarFiltro();
  }

  cambiarMes(nuevoMes: string) {
    this.mesActual = nuevoMes;
    this.aplicarFiltro();
  }

  filtrarHoy(): void {
    const hoy = new Date();

    this.anioActual = hoy.getFullYear();
    this.mesActual = String(hoy.getMonth() + 1).padStart(2, '0');
    this.dia = hoy.getDate();
    this.textoBotonDia = `Día ${this.dia}`;

    this.service.getDia().subscribe();
  }

  private aplicarFiltro() {
    const fecha = `${this.anioActual}-${this.mesActual}-${String(this.dia).padStart(2, '0')}`;
    this.service.filtrarPorFecha(fecha)?.subscribe();
  }
}
