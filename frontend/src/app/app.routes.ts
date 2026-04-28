import { Routes } from '@angular/router';
import { Ventas } from './pages/ventas/ventas';
import { Productos } from './pages/productos/productos';
import { Inicio } from './pages/inicio/inicio';
import { Detalles } from './pages/detalles/detalles';
import { Caja } from './pages/caja/caja';
import { Perfil } from './pages/perfil/perfil';
import { Clientes } from './pages/clientes/clientes';
import { Categorias } from './pages/categorias/categorias';
import { Calles } from './pages/calles/calles';
import { Dia } from './pages/ventas/dia/dia';
import { Mes } from './pages/ventas/mes/mes';
import { Anio } from './pages/ventas/anio/anio';
import { Usuarios } from './pages/usuarios/usuarios';
import { Direccion } from './pages/direccion/direccion';

export const routes: Routes = [
  { path: '', component: Inicio },
  { path: 'caja', component: Caja },
  {
    path: 'ventas',
    component: Ventas,
    children: [
      { path: '', redirectTo: 'dia', pathMatch: 'full' },
      { path: 'dia', component: Dia },
      { path: 'mes', component: Mes },
      { path: 'anio', component: Anio },
    ],
  },
  { path: 'productos', component: Productos },
  { path: 'detalles/:id', component: Detalles },
  { path: 'usuarios', component: Usuarios },
  { path: 'perfil', component: Perfil },
  { path: 'clientes', component: Clientes },
  { path: 'categorias', component: Categorias },
  { path: 'calles', component: Calles },
  { path: 'direcciones', component: Direccion },
];
