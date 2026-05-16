import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Dialog } from '@angular/cdk/dialog';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { CalleService } from '../calle/calle-service';
import { CalleDto, DireccionCompletaDTO, DireccionDto } from './direccion-dto';
import { Formulario } from '../../components/formulario/formulario';
import { Ventana } from '../../components/ventana/ventana';
import { DireccionService } from './direccion-service';
import { RouterLink } from '@angular/router';
import { BarraHeramientas } from '../../components/barra-heramientas/barra-heramientas';

@Component({
  selector: 'app-direcciones',
  imports: [ScrollingModule, CommonModule, RouterLink, BarraHeramientas],
  templateUrl: './direccion.html',
  styleUrl: './direccion.css',
})
export class Direccion implements OnInit {
  private direccionService = inject(DireccionService);
  private calleService = inject(CalleService);
  private dialog = inject(Dialog);

  public listaDirecciones = signal<DireccionCompletaDTO[]>([]);
  public listaCalles = signal<CalleDto[]>([]);
  public cargando = signal(false);

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.cargando.set(true);
    this.calleService.getCalles().subscribe((c) => this.listaCalles.set(c));
    this.direccionService.getCompleto().subscribe({
      next: (d) => {
        this.listaDirecciones.set(d);
        this.cargando.set(false);
      },
      error: () => this.cargando.set(false),
    });
  }

  private formDireccion(datosIniciales?: any) {
    this.dialog
      .open(Formulario, {
        width: '600px',
        data: {
          title:
            datosIniciales?.id || datosIniciales?.direccionId
              ? 'Editar Dirección'
              : 'Nueva Dirección',
          campos: this.obtenerCampos(datosIniciales),
        },
      })
      .closed.subscribe((res: any) => {
        if (res) {
          const dto: DireccionDto = {
            ...res,
            id: datosIniciales?.direccionId || datosIniciales?.id,
            calleId: Number(res.calleId),
          };
          this.direccionService.saveDireccion(dto).subscribe(() => this.cargar());
        }
      });
  }

  nuevaDireccion() {
    this.formDireccion();
  }

  editarDireccion(direccion: DireccionCompletaDTO) {
    this.formDireccion(direccion);
  }

  nuevaCalle(datosTemporales?: any) {
    this.dialog
      .open(Formulario, {
        width: '600px',
        data: {
          title: 'Nueva Calle',
          campos: [
            {
              nombre: 'viaTipo',
              label: 'Tipo',
              tipo: 'select',
              ancho: '150px',
              opciones: [
                { label: '- Seleccione -', valor: '' },
                'Calle',
                'Avenida',
                'Plaza',
                'Paseo',
              ],
              required: true,
              cols: 4,
            },
            { nombre: 'nombre', label: 'Nombre', tipo: 'text', required: true, cols: 8 },
          ],
        },
      })
      .closed.subscribe((res: any) => {
        if (!res) return;
        this.calleService.saveCalle(res as CalleDto).subscribe((nueva) => {
          this.calleService.getCalles().subscribe((listado) => {
            this.listaCalles.set(listado);
            this.dialog.closeAll();
            this.formDireccion({ ...datosTemporales, calleId: nueva.id });
          });
        });
      });
  }

  private obtenerCampos(d?: any) {
    return [
      {
        nombre: 'calleId',
        label: 'Calle / Vía',
        tipo: 'select',
        ancho: '350px',
        valorInicial: d?.direccionId
          ? this.listaCalles().find((c) => c.nombre === d.nombreCalle)?.id
          : d?.calleId || '',
        required: true,
        cols: 8,
        opciones: [
          { label: '- Seleccione -', valor: '' },
          ...this.listaCalles().map((c) => ({ label: `${c.viaTipo} ${c.nombre}`, valor: c.id })),
        ],
      },
      {
        nombre: 'accionCalle',
        tipo: 'boton',
        labelBoton: '+ NUEVA CALLE',
        clase: 'btn-success',
        cols: 4,
        callback: (v: any) => this.nuevaCalle(v),
      },
      {
        nombre: 'numero',
        label: 'Número',
        tipo: 'text',
        valorInicial: d?.numero || '',
        required: true,
        cols: 4,
      },
      {
        nombre: 'pisoPuerta',
        label: 'Piso',
        tipo: 'text',
        valorInicial: d?.pisoPuerta || '',
        cols: 4,
      },
      {
        nombre: 'codigoPostal',
        label: 'C.P.',
        tipo: 'text',
        valorInicial: d?.codigoPostal || '',
        cols: 4,
      },
      {
        nombre: 'nombreLugar',
        label: 'Referencia',
        tipo: 'text',
        valorInicial: d?.nombreLugar || '',
        cols: 12,
      },
      {
        nombre: 'detalles',
        label: 'Detalles',
        tipo: 'text',
        valorInicial: d?.detalles || '',
        cols: 12,
      },
    ];
  }

  borrar(d: DireccionCompletaDTO) {
    this.dialog
      .open<boolean>(Ventana, {
        data: {
          title: 'Eliminar',
          message: `¿Borrar dirección en ${d.nombreCalle}?`,
          btnClass: 'btn-danger',
        },
      })
      .closed.subscribe((conf) => {
        if (conf && d.direccionId)
          this.direccionService.deleteDireccion(d.direccionId).subscribe(() => this.cargar());
      });
  }
}
