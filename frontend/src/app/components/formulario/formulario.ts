import {
  Component,
  ElementRef,
  HostListener,
  inject,
  OnInit,
  QueryList,
  ViewChildren,
  AfterViewInit,
} from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { CommonModule } from '@angular/common';
import { Calendario } from '../calendario/calendario';
import { Select } from '../select/select';
import { Buscador } from '../buscador/buscador';

@Component({
  selector: 'app-formulario',
  standalone: true,
  imports: [ReactiveFormsModule, DragDropModule, CommonModule, Calendario, Select, Buscador],
  templateUrl: './formulario.html',
  styleUrl: './formulario.css',
})
export class Formulario implements OnInit, AfterViewInit {
  private fb = inject(FormBuilder);
  public ref = inject(DialogRef<any>);
  public data = inject<any>(DIALOG_DATA);

  public form!: FormGroup;
  @ViewChildren('inputCampo') inputs!: QueryList<ElementRef<HTMLElement>>;

  constructor() {
    this.ref.disableClose = true;
    this.ref.backdropClick.subscribe(() => this.ref.close(null));
  }

  @HostListener('window:keydown.escape')
  cerrar() {
    this.ref.close(null);
  }

  ngOnInit() {
    const group: any = {};
    this.data.campos.forEach((c: any) => {
      let valor = c.valorInicial !== undefined ? c.valorInicial : '';
      if (c.tipo === 'number' && (valor === '' || valor === 0)) valor = 0;
      if (c.tipo === 'fecha') valor = valor instanceof Date ? valor : new Date();
      const control = [valor, c.required ? Validators.required : null];
      group[c.nombre] = c.readonly ? { value: valor, disabled: true } : control;
    });
    this.form = this.fb.group(group);
  }

  ngAfterViewInit() {
    setTimeout(() => this.inputs.first?.nativeElement.focus(), 100);
  }

  getFecha(nombre: string): Date {
    const val = this.form.get(nombre)?.value;
    return val instanceof Date ? val : new Date(val);
  }

  actualizarFecha(nombre: string, nuevaFecha: Date | string) {
    const fecha = nuevaFecha instanceof Date ? nuevaFecha : new Date(nuevaFecha.replace(/-/g, '/'));
    this.form.get(nombre)?.setValue(fecha, { emitEvent: true });
  }

  navegarFecha(nombre: string, delta: number, modo: 'mes' | 'anio') {
    const fecha = new Date(this.getFecha(nombre));
    modo === 'mes'
      ? fecha.setMonth(fecha.getMonth() + delta)
      : fecha.setFullYear(fecha.getFullYear() + delta);
    this.form.get(nombre)?.setValue(fecha);
  }

  generarDiasMes(nombre: string): (number | null)[] {
    const f = this.getFecha(nombre);
    const offset = new Date(f.getFullYear(), f.getMonth(), 1).getDay();
    const dias = new Date(f.getFullYear(), f.getMonth() + 1, 0).getDate();
    const vacios = offset === 0 ? 6 : offset - 1;
    return [...Array(vacios).fill(null), ...Array.from({ length: dias }, (_, i) => i + 1)];
  }

  obtenerEtiquetaSelect(campo: any): string {
    const valor = this.form.get(campo.nombre)?.value;
    if (!valor && valor !== 0) return campo.placeholder || 'Seleccionar...';
    const opt = campo.opciones?.find((o: any) => (o.valor ?? o) === valor);
    return opt?.nombre || opt?.label || opt || valor;
  }

  manejarEnter(event: Event) {
    const array = this.inputs.toArray();

    const inputActual = event.target as HTMLElement;
    const posicionReal = array.findIndex((input) => input.nativeElement === inputActual);

    if (posicionReal === -1 || posicionReal === array.length - 1) this.confirmar();
    else array[posicionReal + 1].nativeElement.focus();
  }

  confirmar() {
    if (this.form.invalid) return this.form.markAllAsTouched();

    const payload = { ...this.form.value };

    this.data.campos.forEach((c: any) => {
      if (c.tipo === 'fecha') {
        const d =
          payload[c.nombre] instanceof Date ? payload[c.nombre] : new Date(payload[c.nombre]);
        const pad = (n: number) => n.toString().padStart(2, '0');

        payload[c.nombre] =
          `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}:00`;
      }

      if (c.nombre === 'nPersonas') payload[c.nombre] = Number(payload[c.nombre]);
    });

    setTimeout(() => {
      this.ref.close(payload);
    }, 0);
  }

  obtenerEtiquetaBuscador(campo: any): string {
    const valor = this.form.get(campo.nombre)?.value;
    if (!valor && valor !== 0) return campo.placeholder;

    const opt = campo.opciones?.find((o: any) => (o.direccionId ?? o.id ?? o.valor ?? o) === valor);

    if (opt) {
      if (opt.viaTipo) return `${opt.viaTipo} ${opt.nombreCalle}, ${opt.numero}`;
      return opt.nombre || opt.label || opt;
    }
    return valor;
  }
}
