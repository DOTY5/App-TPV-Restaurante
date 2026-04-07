import { Component } from '@angular/core';
import { Teclado } from '../../components/teclado/teclado';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-ventas',
  imports: [Teclado, RouterLink],
  templateUrl: './ventas.html',
  styleUrl: './ventas.css',
})
export class Ventas {}
