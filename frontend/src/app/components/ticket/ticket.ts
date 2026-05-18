import { Component, inject, OnInit, signal, HostListener, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { TicketDto } from './ticket-dto';
import { TicketService } from './ticket-service';

@Component({
  selector: 'app-ticket',
  standalone: true,
  imports: [CommonModule, DragDropModule],
  templateUrl: './ticket.html',
  styleUrl: './ticket.css',
})
export class Ticket implements OnInit {
  public ref = inject(DialogRef);
  public dialogData = inject<any>(DIALOG_DATA);
  private ticketService = inject(TicketService);
  private elementRef = inject(ElementRef);

  ticket = signal<TicketDto | null>(null);

  constructor() {
    this.ref.disableClose = true;
  }

  ngOnInit() {
    this.ticketService.getTicket(this.dialogData.nTicket).subscribe((res) => {
      this.ticket.set(res);
    });

    this.elementRef.nativeElement.addEventListener('mousedown', () => this.traerAlFrente());
  }

  @HostListener('window:keydown', ['$event'])
  manejarEscape(event: KeyboardEvent) {
    if (event.key !== 'Escape') return;

    event.preventDefault();
    event.stopPropagation();

    const paneles = Array.from(document.querySelectorAll('.cdk-overlay-pane')) as HTMLElement[];
    if (paneles.length === 0) return;

    const panelSuperior = paneles[paneles.length - 1];

    const contieneEsteComponente = panelSuperior.contains(this.elementRef.nativeElement);

    if (contieneEsteComponente) {
      console.log('Cerrando ticket enfocado mediante tecla ESC:', this.dialogData.nTicket);
      this.cerrar();
    }
  }

  private traerAlFrente() {
    const parentPane = this.elementRef.nativeElement.closest('.cdk-overlay-pane') as HTMLElement;
    if (parentPane && parentPane.parentElement) {
      parentPane.parentElement.appendChild(parentPane);
    }
  }

  imprimir() {
    const tData = this.ticket();
    if (tData) {
      const textoTicket = this.ticketService.generarTextoTicket(tData);
      if ((window as any).AppPrinter) (window as any).AppPrinter.imprimirTicket(textoTicket);
      else console.log(textoTicket);
    }
  }

  cerrar() {
    this.ref.close();
  }
}
