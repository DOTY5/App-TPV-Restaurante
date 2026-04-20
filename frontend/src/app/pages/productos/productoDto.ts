export interface ProductoDto {
  id: number;
  nombre: string;
  precio: number;
  codigo: number;
  estado: number;
  categoriaId: number;
  nombreCategoria?: string;
  temp?: boolean;
}
