import { CommonModule, registerLocaleData } from '@angular/common';
import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { interval, Subscription } from 'rxjs';

import localeEs from '@angular/common/locales/es';
registerLocaleData(localeEs);

@Component({
  selector: 'app-reloj',
  imports: [CommonModule],
  templateUrl: './reloj.html',
  styleUrl: './reloj.css',
})
export class Reloj implements OnInit, OnDestroy {
  horaActual = signal<Date>(new Date());
  private relojSub!: Subscription;

  ngOnInit() {
    this.relojSub = interval(1000).subscribe(() => {
      this.horaActual.set(new Date());
    });
  }

  ngOnDestroy() {
    if (this.relojSub) this.relojSub.unsubscribe();
  }
}
