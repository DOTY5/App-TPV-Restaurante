import { Component } from '@angular/core';
import { Teclado } from '../../components/teclado/teclado';
import { RouterLink } from '@angular/router';
import { BotonAtras } from '../../components/boton-atras/boton-atras';

@Component({
  selector: 'app-caja',
  imports: [Teclado, RouterLink, BotonAtras],
  templateUrl: './caja.html',
  styleUrl: './caja.css',
})
export class Caja {}
