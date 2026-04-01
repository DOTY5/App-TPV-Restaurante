import { Routes } from '@angular/router';
import { Ventas } from './pages/ventas/ventas';
import { Productos } from './pages/productos/productos';
import { Inicio } from './pages/inicio/inicio';

export const routes: Routes = [
  { path: '', component: Inicio },
  { path: 'ventas', component: Ventas },
  { path: 'productos', component: Productos },
];
