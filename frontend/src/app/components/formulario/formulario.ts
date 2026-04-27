import {
  ChangeDetectorRef,
  Component,
  ElementRef,
  HostListener,
  inject,
  OnInit,
  QueryList,
  ViewChildren,
} from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-formulario',
  standalone: true,
  imports: [ReactiveFormsModule, DragDropModule, CommonModule],
  templateUrl: './formulario.html',
  styleUrl: './formulario.css',
})
export class Formulario implements OnInit {
  private fb = inject(FormBuilder);
  private cd = inject(ChangeDetectorRef);
  public ref = inject(DialogRef<any>);
  public data = inject<{
    title: string;
    campos: any[];
    botonExtra?: {
      label: string;
      clase: string;
      callback: (formValue: any) => void;
    };
  }>(DIALOG_DATA);

  public form!: FormGroup;

  @ViewChildren('inputCampo') inputs!: QueryList<ElementRef<HTMLInputElement>>;

  constructor() {
    this.ref.disableClose = true;

    this.ref.backdropClick.subscribe(() => {
      this.ref.close(null);
    });
  }

  @HostListener('window:keydown', ['$event'])
  manejarEsc(event: KeyboardEvent) {
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();

      this.ref.close(null);
    }
  }

  ngOnInit() {
    this.crearFormulario();
    this.cd.detectChanges();
  }

  ngAfterViewInit() {
    this.enfocarPrimerCampo();
  }

  manejarEnter(event: Event, index: number) {
    event.preventDefault();

    const listaInputs = this.inputs.toArray();
    const esUltimo = index === listaInputs.length - 1;

    if (esUltimo) this.confirmar();
    else {
      const siguiente = listaInputs[index + 1].nativeElement;
      siguiente.focus();
      if (siguiente instanceof HTMLInputElement) siguiente.select();
    }
  }

  private crearFormulario() {
    const group: any = {};

    this.data.campos.forEach((campo) => {
      group[campo.nombre] = [campo.valorInicial ?? '', campo.required ? Validators.required : null];
    });

    this.form = this.fb.group(group);
  }

  private enfocarPrimerCampo() {
    setTimeout(() => {
      if (this.inputs && this.inputs.first) this.inputs.first.nativeElement.focus();
    }, 100);
  }

  confirmar() {
    if (this.form.valid) this.ref.close(this.form.value);
    else this.form.markAllAsTouched();
  }

  ejecutarCallback() {
    if (this.data.botonExtra?.callback) this.data.botonExtra.callback(this.form.value);
  }
}
