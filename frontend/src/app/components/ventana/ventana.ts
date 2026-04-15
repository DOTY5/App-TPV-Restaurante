import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { Component, HostListener, Inject } from '@angular/core';

@Component({
  selector: 'app-ventana',
  imports: [],
  templateUrl: './ventana.html',
  styleUrl: './ventana.css',
})
export class Ventana {
  constructor(
    public ref: DialogRef<boolean>,
    @Inject(DIALOG_DATA) public data: { title: string; message: string; btnClass: string },
  ) {}

  @HostListener('window:keydown', ['$event'])
  handleKeyDown(event: KeyboardEvent) {
    if (event.key === 'Enter' || event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();

      if (event.key === 'Enter') this.ref.close(true);
      if (event.key === 'Escape') this.ref.close(false);
    }
  }
}
