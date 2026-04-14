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

  @HostListener('window:keydown.escape', ['$event'])
  handleKeyDown(event: Event) {
    const keyEvent = event as KeyboardEvent;

    keyEvent.stopPropagation();
    keyEvent.preventDefault();

    this.router.navigate(['/caja']);
  }
}
