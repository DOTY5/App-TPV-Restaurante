import { Component, inject, OnInit } from '@angular/core';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { VentaDto } from '../venta-dto';
import { CommonModule } from '@angular/common';
import { VentaService } from '../venta-service';
import { SelectorFechas } from '../../../components/selector-fechas/selector-fechas';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-dia',
  imports: [ScrollingModule, CommonModule, SelectorFechas],
  templateUrl: './dia.html',
  styleUrl: './dia.css',
})
export class Dia implements OnInit {
  public service = inject(VentaService);

  private router = inject(Router);
  private route = inject(ActivatedRoute);

  public anioUrl = new Date().getFullYear();
  public mesUrl = String(new Date().getMonth() + 1).padStart(2, '0');
  public diaUrl = new Date().getDate();

  ngOnInit() {
    const params = this.route.snapshot.queryParams;
    if (params['anio'] && params['mes'] && params['dia']) {
      this.anioUrl = Number(params['anio']);
      this.mesUrl = params['mes'].toString().padStart(2, '0');
      this.diaUrl = Number(params['dia']);

      this.manejarCambioFecha({
        anio: this.anioUrl,
        mes: this.mesUrl,
        dia: this.diaUrl,
      });
    }
  }

  manejarCambioFecha(event: { anio: number; mes: string; dia: number }) {
    const fecha = `${event.anio}-${event.mes}-${String(event.dia).padStart(2, '0')}`;
    this.service.filtrarPorFecha(fecha)?.subscribe((data) => {
      this.service.datos.set(data);
    });
  }

  filtrarHoy(selector: any): void {
    selector.resetHoy();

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
