import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import {
  Component,
  HostListener,
  Inject,
  ViewChild,
  ElementRef,
  AfterViewInit,
  inject,
} from '@angular/core';
import { DragDropModule } from '@angular/cdk/drag-drop';

@Component({
  selector: 'app-ventana',
  standalone: true,
  imports: [DragDropModule],
  templateUrl: './ventana.html',
  styleUrl: './ventana.css',
})
export class Ventana implements AfterViewInit {
  public ref = inject(DialogRef<boolean | null>);
  public data = inject<{ title: string; message: string; btnClass: string }>(DIALOG_DATA);

  @ViewChild('btnConfirmar') btnConfirmar!: ElementRef<HTMLButtonElement>;
  @ViewChild('btnCancelar') btnCancelar!: ElementRef<HTMLButtonElement>;

  constructor() {
    this.ref.disableClose = true;

    this.ref.backdropClick.subscribe(() => {
      this.ref.close(null);
    });
  }

  @HostListener('window:keydown', ['$event'])
  handleKeyDown(event: KeyboardEvent) {
    if (event.key === 'Enter') {
      event.preventDefault();
      const isCancelar = document.activeElement === this.btnCancelar.nativeElement;
      this.ref.close(!isCancelar);
    } else if (event.key === 'Escape') {
      this.ref.close(false);
    } else if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      if (document.activeElement === this.btnConfirmar.nativeElement)
        this.btnCancelar.nativeElement.focus();
      else this.btnConfirmar.nativeElement.focus();
    }
  }

  ngAfterViewInit() {
    setTimeout(() => this.btnConfirmar.nativeElement.focus(), 50);
  }
}
