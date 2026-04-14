import { Component, HostListener, OnDestroy, inject } from '@angular/core';
import { Location } from '@angular/common';

@Component({
  selector: 'app-boton-atras',
  imports: [],
  templateUrl: './boton-atras.html',
  styleUrl: './boton-atras.css',
})
export class BotonAtras implements OnDestroy {
  private location = inject(Location);

  @HostListener('window:keydown.escape', ['$event'])
  handleKeyDown(event: Event) {
    const keyEvent = event as KeyboardEvent;

    keyEvent.stopPropagation();
    keyEvent.preventDefault();

    this.goBack();
  }

  goBack(): void {
    this.location.back();
  }

  ngOnDestroy(): void {
    console.log('Botón eliminado y memoria liberada');
  }
}
