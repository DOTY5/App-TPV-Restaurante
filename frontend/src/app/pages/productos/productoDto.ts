export interface ProductoDto {
  id: number;
  nombre: string;
  precio: number;
  categoriaId: number;
  nombreCategoria?: string;
  temp?: boolean;
}
