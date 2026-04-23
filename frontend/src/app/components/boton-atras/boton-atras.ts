import { Component, HostListener, inject, OnDestroy } from '@angular/core';
import { Dialog } from '@angular/cdk/dialog';
import { Router } from '@angular/router';

@Component({
  selector: 'app-boton-atras',
  standalone: true,
  imports: [],
  templateUrl: './boton-atras.html',
  styleUrl: './boton-atras.css',
})
export class BotonAtras implements OnDestroy {
  private router = inject(Router);
  private dialog = inject(Dialog);

  @HostListener('window:keydown.escape', ['$event'])
  handleKeyDown(event: Event) {
    const keyEvent = event as KeyboardEvent;
    if (this.dialog.openDialogs.length) return;

    const activo = document.activeElement;
    const esInput =
      activo instanceof HTMLInputElement ||
      activo instanceof HTMLTextAreaElement ||
      activo instanceof HTMLSelectElement;

    if (esInput) {
      (activo as HTMLElement).blur();
      keyEvent.preventDefault();
      keyEvent.stopPropagation();
    } else this.goBack();
  }

  goBack() {
    this.router.navigate(['/']);
  }

  ngOnDestroy(): void {
    console.log('Botón eliminado');
  }
}
