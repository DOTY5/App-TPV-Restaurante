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

@Component({
  selector: 'app-formulario',
  standalone: true,
  imports: [ReactiveFormsModule, DragDropModule, CommonModule, Calendario, Select],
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
      const valor = c.tipo === 'fecha' ? c.valorInicial || new Date() : c.valorInicial || '';
      group[c.nombre] = [valor, c.required ? Validators.required : null];
    });
    this.form = this.fb.group(group);
  }

  ngAfterViewInit() {
    setTimeout(() => this.inputs.first?.nativeElement.focus(), 100);
  }

  // --- MÉTODOS DE APOYO ---

  obtenerEtiquetaSelect(campo: any): string {
    const valor = this.form.get(campo.nombre)?.value;
    if (!valor && valor !== 0) return campo.placeholder || 'Seleccionar...';
    const opt = campo.opciones?.find((o: any) => (o.valor ?? o) === valor);
    return opt?.nombre || opt?.label || opt || valor;
  }

  navegarFecha(nombre: string, delta: number, modo: 'mes' | 'anio') {
    const ctrl = this.form.get(nombre);
    const fecha = new Date(ctrl?.value || new Date());
    modo === 'mes'
      ? fecha.setMonth(fecha.getMonth() + delta)
      : fecha.setFullYear(fecha.getFullYear() + delta);
    ctrl?.setValue(fecha);
  }

  generarDiasMes(nombre: string): (number | null)[] {
    const fecha = this.form.get(nombre)?.value || new Date();
    const inicio = new Date(fecha.getFullYear(), fecha.getMonth(), 1).getDay();
    const offset = inicio === 0 ? 6 : inicio - 1;
    const dias = new Date(fecha.getFullYear(), fecha.getMonth() + 1, 0).getDate();
    return [...Array(offset).fill(null), ...Array.from({ length: dias }, (_, i) => i + 1)];
  }

  // --- NAVEGACIÓN Y ENVÍO ---

  manejarEnter(event: Event, index: number) {
    const inputsArray = this.inputs.toArray();
    if (index === inputsArray.length - 1) {
      this.confirmar();
    } else {
      inputsArray[index + 1].nativeElement.focus();
    }
  }

  confirmar() {
    if (this.form.valid) this.ref.close(this.form.value);
    else this.form.markAllAsTouched();
  }
}
