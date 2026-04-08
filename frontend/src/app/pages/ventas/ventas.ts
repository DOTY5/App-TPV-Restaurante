import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { VentaDto } from './ventaDto';
import { VentaService } from './venta-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ventas',
  imports: [CommonModule],
  templateUrl: './ventas.html',
  styleUrl: './ventas.css',
})
export class Ventas implements OnInit {
  public listaVentas: VentaDto[] = [];

  constructor(
    private service: VentaService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.service.findAll().subscribe({
      next: (data) => {
        this.listaVentas = data;
        this.cdr.detectChanges(); // 3. ¡Obliga a Angular a pintar!
      },
      error: (err) => {
        console.error('Error al cargar ventas', err);
      },
    });
  }
}
