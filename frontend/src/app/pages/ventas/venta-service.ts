import { inject, Injectable, signal } from '@angular/core';
import { ApiService } from '../../services/api-service';
import { VentaDto } from './venta-dto';

@Injectable({
  providedIn: 'root',
})
export class VentaService {
  private api = inject(ApiService);

  datos = signal<any[]>([]);

  findAll() {
    return this.api.get<VentaDto[]>('ventas');
  }

  findHistorial() {
    return this.api.get<VentaDto[]>('ventas/reporte/historial');
  }

  getDia() {
    return this.api.get<VentaDto[]>('ventas/reporte/dia');
  }

  getMes() {
    return this.api.get<VentaDto[]>('ventas/reporte/mes');
  }

  getHistorialAgrupado() {
    return this.api.get<VentaDto[]>('ventas/reporte/agrupado');
  }

  filtrarPorFecha(fecha: string) {
    const inicio = `${fecha}T01:00:00`;
    const d = new Date(fecha);
    d.setDate(d.getDate() + 1);

    const fechaFin = d.toISOString().split('T')[0];
    const fin = `${fechaFin}T01:00:00`;

    return this.api.get<VentaDto[]>(`ventas/reporte/rango?inicio=${inicio}&fin=${fin}`);
  }

  filtrarPorMes(fecha: string) {
    const inicio = `${fecha}T01:00:00`;

    const d = new Date(fecha);
    d.setMonth(d.getMonth() + 1);
    const fin = `${d.toISOString().split('T')[0]}T01:00:00`;

    return this.api.get<VentaDto[]>(`ventas/reporte/rango?inicio=${inicio}&fin=${fin}`);
  }

  filtrarPorAnio(fecha: string) {
    const inicio = `${fecha}T01:00:00`;

    const d = new Date(fecha);
    d.setFullYear(d.getFullYear() + 1);

    const fin = `${d.toISOString().split('T')[0]}T01:00:00`;

    return this.api.get<VentaDto[]>(`ventas/reporte/rango?inicio=${inicio}&fin=${fin}`);
  }

  save(venta: VentaDto) {
    return this.api.post<VentaDto>('ventas', venta);
  }

  getEstadisticas(ref: string) {
    return this.api.get<{
      totalPedidos: number;
      montoAcumulado: number;
      ultimoPedido: string;
    }>(`ventas/estadisticas/${ref}`);
  }
}
