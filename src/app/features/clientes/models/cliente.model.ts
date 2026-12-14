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