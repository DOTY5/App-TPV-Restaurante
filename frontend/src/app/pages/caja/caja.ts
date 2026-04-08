import { Component } from '@angular/core';
import { Teclado } from '../../components/teclado/teclado';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-caja',
  imports: [Teclado, RouterLink],
  templateUrl: './caja.html',
  styleUrl: './caja.css',
})
export class Caja {}
