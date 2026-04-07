import { Routes } from '@angular/router';
import { Ventas } from './pages/ventas/ventas';
import { Productos } from './pages/productos/productos';
import { Inicio } from './pages/inicio/inicio';
import { Detalles } from './pages/detalles/detalles';

export const routes: Routes = [
  { path: '', component: Inicio },
  { path: 'ventas', component: Ventas },
  { path: 'productos', component: Productos },
  { path: 'detalles/:id', component: Detalles },
];
