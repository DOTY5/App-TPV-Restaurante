import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Dialog } from '@angular/cdk/dialog';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { CallesService } from './calles-service';
import { CalleDto, DireccionCompletaDTO } from '../direccion/direccionDto';
import { BotonAtras } from '../../components/boton-atras/boton-atras';
import { Formulario } from '../../components/formulario/formulario';
import { Ventana } from '../../components/ventana/ventana';
import { DireccionService } from '../direccion/direccion-service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-calles',
  standalone: true,
  imports: [CommonModule, BotonAtras, ScrollingModule, RouterLink],
  templateUrl: './calles.html',
  styleUrl: './calles.css',
})
export class Calles implements OnInit {
  private calleService = inject(CallesService);
  private dialog = inject(Dialog);

  public listaCalles = signal<CalleDto[]>([]);
  public cargando = signal(false);

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.cargando.set(true);
    this.calleService.getCalles().subscribe({
      next: (c) => {
        this.listaCalles.set(c);
        this.cargando.set(false);
      },
      error: () => this.cargando.set(false),
    });
  }

  nuevaCalle() {
    this.formCalle();
  }

  editar(calle: CalleDto) {
    this.formCalle(calle);
  }

  private formCalle(datos?: CalleDto) {
    this.dialog
      .open(Formulario, {
        width: '600px',
        data: {
          title: datos ? 'Editar Calle' : 'Nueva Calle',
          campos: [
            {
              nombre: 'viaTipo',
              label: 'Tipo',
              tipo: 'select',
              valorInicial: datos?.viaTipo || '',
              required: true,
              opciones: [
                { label: '- Seleccione -', valor: '' },
                'Calle',
                'Avenida',
                'Plaza',
                'Paseo',
              ],
              cols: 4,
            },
            {
              nombre: 'nombre',
              label: 'Nombre',
              tipo: 'text',
              valorInicial: datos?.nombre || '',
              required: true,
              cols: 8,
            },
          ],
        },
      })
      .closed.subscribe((res: any) => {
        if (!res) return;
        const dto = { ...res, id: datos?.id };
        this.calleService.saveCalle(dto).subscribe(() => this.cargar());
      });
  }

  eliminar(c: CalleDto) {
    this.dialog
      .open<boolean>(Ventana, {
        data: {
          title: 'Eliminar',
          message: `¿Borrar la calle ${c.viaTipo} ${c.nombre}?`,
          btnClass: 'btn-danger',
        },
      })
      .closed.subscribe((conf) => {
        if (conf && c.id) {
          this.calleService.deleteCalle(c.id).subscribe(() => this.cargar());
        }
      });
  }
}
