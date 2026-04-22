import { Component, HostListener, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-inicio',
  imports: [RouterLink],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
})
export class Inicio {
  private router = inject(Router);

  @HostListener('window:keydown', ['$event'])
  handleKeyDown(event: KeyboardEvent) {
    if (event.target instanceof HTMLInputElement) return;

    const routes: Record<string, string> = {
      Escape: '/caja',
      '1': '/ventas',
      '2': '/productos',
      '3': '/categorias',
      '4': '/perfil',
      '5': '/clientes',
      '6': '/calles',
    };

    if (routes[event.key]) {
      this.router.navigate([routes[event.key]]);
    }
  }
}
