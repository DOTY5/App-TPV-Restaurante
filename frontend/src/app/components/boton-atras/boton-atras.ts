import { Component, HostListener, inject, input, OnDestroy } from '@angular/core';
import { Dialog } from '@angular/cdk/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { Boton } from '../boton/boton';

@Component({
  selector: 'app-boton-atras',
  imports: [Boton],
  templateUrl: './boton-atras.html',
  styleUrl: './boton-atras.css',
})
export class BotonAtras implements OnDestroy {
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private dialog = inject(Dialog);

  ruta = input<string>('/');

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
    this.router.navigate([this.ruta()], { relativeTo: this.route });
  }

  ngOnDestroy(): void {
    console.log('Botón eliminado');
  }
}
