import { Component, inject, OnInit } from '@angular/core';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { VentaDto } from '../ventaDto';
import { CommonModule } from '@angular/common';
import { VentaService } from '../venta-service';
import { SelectorFechas } from '../../../components/selector-fechas/selector-fechas';

@Component({
  selector: 'app-dia',
  imports: [ScrollingModule, CommonModule, SelectorFechas],
  templateUrl: './dia.html',
  styleUrl: './dia.css',
})
export class Dia implements OnInit {
  public service = inject(VentaService);

  ngOnInit(): void {}

  manejarCambioFecha(event: { anio: number; mes: string; dia: number }) {
    const fecha = `${event.anio}-${event.mes}-${String(event.dia).padStart(2, '0')}`;
    this.service.filtrarPorFecha(fecha)?.subscribe((data) => {
      this.service.datos.set(data);
    });
  }

  filtrarHoy(selector: any): void {
    selector.reseteatAHoy();

    this.service.getDia().subscribe((data) => {
      this.service.datos.set(data);
    });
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
}
