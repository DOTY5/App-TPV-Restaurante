export interface ProductoDto {
  id: number;
  nombre: string;
  precio: number;
  codigo: string;
  estado: number;
  categoriaId: number;
  nombreCategoria?: string;
  temp?: boolean;
}
