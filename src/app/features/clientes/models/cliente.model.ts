export interface Cliente {
  id: string;
  nombre: string;
  sector: string;
  responsable: string;
  telefono?: string;
  correo: string;
  inicioRelacion?: string;
  tarifaMensual: number;
  colaboradoresActivos: number;
  iniciales: string[];
  roles: string[];
  venceFecha?: string;
  estadoVencimiento?: string;
}

// Tipo auxiliar para la creación (omite campos calculados por el backend)
export type NuevoClienteDTO = Omit<Cliente, 'id' | 'colaboradoresActivos' | 'iniciales' | 'roles'>;

/** Colaborador asignado a un cliente. Si no tiene `hasta`, sigue activo. */
export interface Asignacion {
  id: string;
  nombre: string;
  rol: string;
  iniciales: string;
  desde: string;   // ISO: 2024-03-01
  hasta?: string;  // ISO: si existe, pasa al histórico
}

export type EstadoContrato = 'Vigente' | 'Por renovar' | 'Vencido';

export interface Contrato {
  id: string;
  nombre: string;
  inicio: string;
  fin: string;
  estado: EstadoContrato;
}

/** Respuesta de GET /api/clientes/{id} */
export interface ClienteConDetalle extends Cliente {
  asignaciones: Asignacion[];
  contratos: Contrato[];
}