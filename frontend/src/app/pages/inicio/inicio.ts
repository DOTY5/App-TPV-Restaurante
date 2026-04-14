import { Component, HostListener } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-inicio',
  imports: [RouterLink],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
})
export class Inicio {
  constructor(private router: Router) {}

  @HostListener('window:keydown', ['$event'])
  handleKeyDown(event: KeyboardEvent) {
    if (event.target instanceof HTMLInputElement) return;

    switch (event.key) {
      case 'Escape':
        this.router.navigate(['/caja']);
        break;
      case '1':
        this.router.navigate(['/ventas']);
        break;
      case '2':
        this.router.navigate(['/productos']);
        break;
      case '3':
        this.router.navigate(['/categorias']);
        break;
      case '4':
        this.router.navigate(['/perfil']);
        break;
      case '5':
        this.router.navigate(['/clientes']);
        break;
      case '6':
        this.router.navigate(['/calles']);
        break;
    }
  }
}
