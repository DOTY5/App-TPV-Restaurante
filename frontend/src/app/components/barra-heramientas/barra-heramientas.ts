import { Component, input } from '@angular/core';
import { BotonAtras } from '../boton-atras/boton-atras';
import { Reloj } from '../reloj/reloj';

@Component({
  selector: 'app-barra-heramientas',
  imports: [BotonAtras, Reloj],
  templateUrl: './barra-heramientas.html',
  styleUrl: './barra-heramientas.css',
})
export class BarraHeramientas {
  rutaAtras = input<string>('/');
}
