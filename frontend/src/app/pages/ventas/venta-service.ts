import { inject, Injectable, signal } from '@angular/core';
import { ApiService } from '../../services/api-service';
import { VentaDto } from './ventaDto';
import { tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class VentaService {
  private api = inject(ApiService);

  listaVentas = signal<any[]>([]);

  findAll() {
    return this.api.get<VentaDto[]>('ventas');
  }

  findHistorial() {
    return this.api
      .get<VentaDto[]>('ventas/reporte/historial')
      .pipe(tap((data) => this.listaVentas.set(data)));
  }

  getDia() {
    return this.api
      .get<VentaDto[]>('ventas/reporte/dia')
      .pipe(tap((data) => this.listaVentas.set(data)));
  }

  getMes() {
    return this.api
      .get<VentaDto[]>('ventas/reporte/mes')
      .pipe(tap((data) => this.listaVentas.set(data)));
  }

  filtrarPorFecha(fecha: string) {
    if (!fecha) return;

    const inicio = `${fecha}T01:00:00`;
    const d = new Date(fecha);
    d.setDate(d.getDate() + 1);

    const fechaFin = d.toISOString().split('T')[0];
    const fin = `${fechaFin}T01:00:00`;

    return this.api
      .get<VentaDto[]>(`ventas/reporte/rango?inicio=${inicio}&fin=${fin}`)
      .pipe(tap((data) => this.listaVentas.set(data)));
  }

  create(venta: VentaDto) {
    return this.api.post<VentaDto>('ventas', venta);
  }
}
