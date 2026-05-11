import { inject, Injectable } from '@angular/core';
import { Dialog } from '@angular/cdk/dialog';
import { Formulario } from '../../components/formulario/formulario';
import { CalleService } from '../calle/calle-service';
import { DireccionService } from './direccion-service';
import { CalleDto, DireccionDto } from './direccion-dto';
import { switchMap, of, Observable, tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class DireccionHelperService {
  private dialog = inject(Dialog);
  private calleService = inject(CalleService);
  private direccionService = inject(DireccionService);

  // --- CREAR CALLE ---
  crearCalle(): Observable<CalleDto | null> {
    return this.dialog.open(Formulario, {
      width: '600px',
      data: {
        title: 'Nueva Calle',
        campos: [
          {
            nombre: 'viaTipo', label: 'Tipo', tipo: 'select', ancho: '150px',
            required: true,
            opciones: ['Calle', 'Avenida', 'Plaza', 'Paseo'],
            cols: 4,
          },
          { nombre: 'nombre', label: 'Nombre', tipo: 'text', required: true, cols: 8 },
        ]
      }
    }).closed.pipe(
      switchMap(res => res ? this.calleService.saveCalle(res as CalleDto) : of(null))
    );
  }

  // --- FORMULARIO PRINCIPAL (CREAR / EDITAR) ---
  crearDireccion(listaCalles: CalleDto[], datos?: any): Observable<any> {
    const esEdicion = !!(datos?.id || datos?.direccionId);
    
    return this.dialog.open(Formulario, {
      width: '600px',
      data: {
        title: esEdicion ? 'Editar Dirección' : 'Nueva Dirección',
        campos: [
          {
            nombre: 'calleId', label: 'Calle / Vía', tipo: 'select', ancho: '350px',
            required: true,
            cols: 8,
            opciones: listaCalles.map(c => ({ label: `${c.viaTipo} ${c.nombre}`, valor: c.id })),
            valorInicial: datos?.direccionId 
              ? listaCalles.find(c => c.nombre === datos.nombreCalle)?.id 
              : datos?.calleId || ''
          },
          {
            nombre: 'accionCalle', tipo: 'boton', labelBoton: '+ NUEVA CALLE', clase: 'btn-success',
            cols: 4,
            callback: (formVal: any) => {
              this.crearCalle().subscribe(nueva => {
                if (nueva) {
                  this.dialog.closeAll();
                  this.crearDireccion([...listaCalles, nueva], { ...formVal, calleId: nueva.id }).subscribe();
                }
              });
            }
          },
          { nombre: 'numero', label: 'Número', tipo: 'text', 
            required: true, 
            cols: 4, 
            valorInicial: datos?.numero || '' 
          },
          { nombre: 'pisoPuerta', label: 'Piso', tipo: 'text', 
            cols: 4, 
            valorInicial: datos?.pisoPuerta || '' 
          },
          { nombre: 'codigoPostal', label: 'C.P.', tipo: 'text', 
            cols: 4, 
            valorInicial: datos?.codigoPostal || '' 
          },
          { nombre: 'nombreLugar', label: 'Referencia', tipo: 'text', 
            cols: 12, 
            valorInicial: datos?.nombreLugar || '' 
          },
          { nombre: 'detalles', label: 'Detalles', tipo: 'text', 
            cols: 12, valorInicial: datos?.detalles || '' 
          }
        ]
      }
    }).closed.pipe(
      switchMap((res: any) => {
        if (!res) return of(null);
        const dto: DireccionDto = {
          ...res,
          id: datos?.direccionId || datos?.id,
          calleId: Number(res.calleId)
        };
        return this.direccionService.saveDireccion(dto);
      })
    );
  }
}
