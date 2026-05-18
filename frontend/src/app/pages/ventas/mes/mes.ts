import { ScrollingModule } from '@angular/cdk/scrolling';
import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { VentaService } from '../venta-service';
import { ResumenVentaDto, VentaDto } from '../venta-dto';
import { SelectorFechas } from '../../../components/selector-fechas/selector-fechas';

@Component({
  selector: 'app-mes',
  imports: [CommonModule, ScrollingModule, SelectorFechas],
  templateUrl: './mes.html',
  styleUrl: './mes.css',
})
export class Mes implements OnInit {
  public service = inject(VentaService);

  private router = inject(Router);
  private route = inject(ActivatedRoute);

  public anioUrl = new Date().getFullYear();
  public mesUrl = String(new Date().getMonth() + 1).padStart(2, '0');

  indiceSeleccionado: number | null = null;

  ngOnInit() {
    const params = this.route.snapshot.queryParams;
    if (params['anio'] && params['mes']) {
      this.anioUrl = Number(params['anio']);
      this.mesUrl = params['mes'].toString().padStart(2, '0');

      this.manejarCambioFecha({
        anio: this.anioUrl,
        mes: this.mesUrl,
      });
    }
  }

  manejarClic(resumen: ResumenVentaDto, index: number) {
    if (this.indiceSeleccionado === index) this.irADetalleDia(resumen);
    else this.indiceSeleccionado = index;
  }

  irADetalleDia(resumen: any) {
    const [anio, mes, dia] = resumen.fecha.split('-');

    this.router.navigate(['../dia'], {
      relativeTo: this.route,
      queryParams: {
        anio: anio,
        mes: mes,
        dia: dia,
      },
    });
  }

  manejarCambioFecha(event: { anio: number; mes: string }) {
    const fechaBusqueda = `${event.anio}-${event.mes}-01`;
    this.service.filtrarPorMes(fechaBusqueda)?.subscribe((data) => {
      this.service.datos.set(this.procesarVentas(data));
    });
  }

  filtrarMes(selector: any) {
    selector.resetHoy();
  }

  private procesarVentas(ventas: VentaDto[]): ResumenVentaDto[] {
    const mapa = ventas.reduce((acc, v) => {
      const fecha = v.fechaEmision?.split('T')[0];
      if (!fecha) return acc;

      if (v.estado && v.estado !== 'PAGADA') return acc;

      const item = acc.get(fecha) ?? {
        fecha,
        totalEfectivo: 0,
        totalTarjeta: 0,
        totalOtro: 0,
        totalPagado: 0,
        totalBruto: 0,
        cantidadTickets: 0,
      };

      item.totalEfectivo += v.pagoEfectivo ?? 0;
      item.totalTarjeta += v.pagoTarjeta ?? 0;
      item.totalOtro += v.pagoOtro ?? 0;
      item.totalPagado += v.montoTotalPagado ?? 0;
      item.totalBruto += v.montoTotalBruto ?? 0;

      item.cantidadTickets++;

      return acc.set(fecha, item);
    }, new Map<string, ResumenVentaDto>());

    return [...mapa.values()].sort((a, b) => a.fecha.localeCompare(b.fecha));
  }

  imprimir() {
    const datos = this.service.datos();
    if (!datos || datos.length === 0) return;

    const ancho = 48;
    let t = '';

    const centro = (txt: string) => {
      const texto = txt || '';
      if (texto.length >= ancho) return texto.substring(0, ancho);
      const espaciosFaltantes = ancho - texto.length;
      const mitad = Math.floor(espaciosFaltantes / 2);
      return ' '.repeat(mitad) + texto + ' '.repeat(espaciosFaltantes - mitad);
    };

    const primerRegistro = datos[0];
    const fechaObjPrimer = new Date(primerRegistro.fecha);
    const mesAnioTitulo = primerRegistro
      ? `${fechaObjPrimer.toLocaleString('es-ES', { month: 'long' }).toUpperCase()} ${fechaObjPrimer.getFullYear()}`
      : 'DEL MES';

    t += `>>>RESUMEN DE ${mesAnioTitulo}\n\n`;
    t += centro(`Generado el: ${new Date().toLocaleString('es-ES')}`) + '\n';
    t += '='.repeat(ancho) + '\n';

    t += 'DIA  TKS   EFECTIVO   TARJETA    OTROS     TOTAL\n';
    t += '-'.repeat(ancho) + '\n';

    datos.forEach((resumen: any) => {
      const fechaObj = new Date(resumen.fecha);

      const diaMes = fechaObj.toLocaleDateString('es-ES', { day: '2-digit' }).padStart(3);
      const tksInfo = `${resumen.cantidadTickets}`.padStart(4);

      const efe = resumen.totalEfectivo.toFixed(2).padStart(10);
      const tar = resumen.totalTarjeta.toFixed(2).padStart(9);
      const otr = resumen.totalOtro.toFixed(2).padStart(8);
      const tot = resumen.totalPagado.toFixed(2).padStart(9);

      t += `${diaMes} ${tksInfo} ${efe} ${tar} ${otr} ${tot}\n`;
    });

    const granTotal = datos.reduce((acc: number, r: any) => acc + r.totalPagado, 0);
    t += '='.repeat(ancho) + '\n';
    t += `>>>TOTAL: ${granTotal.toFixed(2)}€\n\n`;
    t += centro('*** FIN DEL REPORTE ***') + '\n';

    if ((window as any).AppPrinter) (window as any).AppPrinter.imprimirTicket(t);
    else console.log(t);
  }
}
