import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { TicketDto, TicketDetalle } from './ticket-dto';
import { TicketService } from './ticket-service';

@Component({
  selector: 'app-ticket',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ticket.html',
  styleUrl: './ticket.css',
})
export class Ticket implements OnInit {
  public ref = inject(DialogRef);
  public dialogData = inject<any>(DIALOG_DATA);
  private ticketService = inject(TicketService);

  ticket = signal<TicketDto | null>(null);

  ngOnInit() {
    this.ticketService.getTicket(this.dialogData.nTicket).subscribe((res) => {
      this.ticket.set(res);
    });
  }

  imprimir() {
    const tData = this.ticket();
    if (tData) {
      const textoTicket = this.ticketService.generarTextoTicket(tData);
      if ((window as any).AppPrinter) (window as any).AppPrinter.imprimirTicket(textoTicket);
      else console.log(textoTicket);
    }
    this.ref.close();
  }
}
