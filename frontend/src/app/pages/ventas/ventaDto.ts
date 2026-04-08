export interface VentaDto {
  id?: number;
  clienteId?: number;
  numeroTicket?: string;
  montoTotal?: number;
  montoSubtotal?: number;
  montoImpuesto?: number;
  fechaEmision?: string;
}
