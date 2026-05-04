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

export const routes: Routes = [
  { path: '', component: Inicio },
  { path: 'caja', component: Caja },
  {
    path: 'ventas',
    component: Venta,
    children: [
      { path: '', redirectTo: 'dia', pathMatch: 'full' },
      { path: 'dia', component: Dia },
      { path: 'mes', component: Mes },
      { path: 'anio', component: Anio },
    ],
  },
  { path: 'productos', component: Producto },
  { path: 'categorias', component: Categorias },
  { path: 'detalles/:id/:tipo', component: Detalle },
  { path: 'pedidos/:id', component: Pedido },
  { path: 'usuarios', component: Usuario },
  { path: 'perfil', component: Perfil },
  { path: 'clientes', component: Cliente },
  { path: 'reservas', component: Reserva },
  { path: 'calles', component: Calle },
  { path: 'direcciones', component: Direccion },
];
