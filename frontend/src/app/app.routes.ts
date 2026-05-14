import { Routes } from '@angular/router';
import { Venta } from './pages/ventas/venta';
import { Producto } from './pages/productos/producto';
import { Inicio } from './pages/inicio/inicio';
import { Detalle } from './pages/detalle/detalle';
import { Caja } from './pages/caja/caja';
import { Perfil } from './pages/perfil/perfil';
import { Cliente } from './pages/cliente/cliente';
import { Categorias } from './pages/categoria/categoria';
import { Calle } from './pages/calle/calle';
import { Dia } from './pages/ventas/dia/dia';
import { Mes } from './pages/ventas/mes/mes';
import { Anio } from './pages/ventas/anio/anio';
import { Usuario } from './pages/usuarios/usuario';
import { Direccion } from './pages/direccion/direccion';
import { Reserva } from './pages/reserva/reserva';
import { Pedido } from './pages/pedido/pedido';
import { urlGuard } from './utils/url-guard';

export const routes: Routes = [
  { path: '', component: Inicio },
  { path: 'caja', component: Caja },
  {
    path: 'ventas',
    component: Venta,
    canActivate: [urlGuard],
    children: [
      { path: '', redirectTo: 'dia', pathMatch: 'full' },
      { path: 'dia', component: Dia },
      { path: 'mes', component: Mes },
      { path: 'anio', component: Anio },
    ],
  },
  { path: 'productos', component: Producto, canActivate: [urlGuard] },
  { path: 'categorias', component: Categorias, canActivate: [urlGuard] },
  { path: 'detalles/:id/:tipo', component: Detalle },
  { path: 'pedidos/:id', component: Pedido, canActivate: [urlGuard] },
  { path: 'usuarios', component: Usuario, canActivate: [urlGuard] },
  { path: 'perfil', component: Perfil, canActivate: [urlGuard] },
  { path: 'clientes', component: Cliente, canActivate: [urlGuard] },
  { path: 'reservas', component: Reserva },
  { path: 'calles', component: Calle, canActivate: [urlGuard] },
  { path: 'direcciones', component: Direccion, canActivate: [urlGuard] },
  { path: '**', redirectTo: '' },
];
