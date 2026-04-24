export interface UsuarioDto {
  id?: number;
  nombre: string;
  usuario: string;
  contrasena?: string;
  rol: 'ADMIN' | 'CAMARERO' | 'COCINA' | 'REPARTIDOR';
  activa: boolean;
}
