import { Component, HostListener, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
})
export class Inicio {
  private router = inject(Router);

  @HostListener('window:keydown', ['$event'])
  handleKeyDown(event: KeyboardEvent) {
    if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement)
      return;

    const routes: Record<string, string> = {
      '1': '/ventas',
      '2': '/productos',
      '3': '/categorias',
      '4': '/usuarios',
      '5': '/perfil',
      '6': '/reservas',
      '7': '/clientes',
      '8': '/direcciones',
      Escape: '/caja',
    };

    if (routes[event.key]) this.router.navigate([routes[event.key]]);
  }
}
