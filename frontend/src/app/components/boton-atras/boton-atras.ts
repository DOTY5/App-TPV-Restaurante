import { Component, HostListener, OnDestroy, inject } from '@angular/core';
import { Location } from '@angular/common';
import { Dialog } from '@angular/cdk/dialog';

@Component({
  selector: 'app-boton-atras',
  imports: [],
  templateUrl: './boton-atras.html',
  styleUrl: './boton-atras.css',
})
export class BotonAtras implements OnDestroy {
  private location = inject(Location);
  private dialog = inject(Dialog);

  @HostListener('window:keydown.escape', ['$event'])
  handleKeyDown(event: Event) {
    if (this.dialog.openDialogs.length > 0) return;

    const activo = document.activeElement;
    const esInput =
      activo instanceof HTMLInputElement ||
      activo instanceof HTMLSelectElement ||
      activo instanceof HTMLTextAreaElement;

    if (esInput) {
      (activo as HTMLElement).blur();
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    this.goBack();
  }

  goBack(): void {
    this.location.back();
  }

  ngOnDestroy(): void {
    console.log('Botón eliminado y memoria liberada');
  }
}
