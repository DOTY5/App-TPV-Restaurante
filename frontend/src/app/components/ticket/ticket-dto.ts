export interface TicketDetalle {
  ud: number;
  precio: number;
  concepto: string;
  suma: number;
}

export interface TicketDto {
  data: {
    nombre: string;
    nif: string;
    direccion: string;
    telefono: string;
    nTicket: string;
    fecha: string;
    referenciaId: string;
    tipoServicio: string;
    nPersonas: number;
    total: number;
    iva: number;
    base: number;
    cuota: number;

    lugarDetalle?: string;
    notaServicio?: string;
    nombreRecoger?: string;
  };
  detalles: TicketDetalle[];
}
