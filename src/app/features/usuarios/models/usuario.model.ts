export type Rol = 'admin' | 'gestor' | 'consulta';

export interface Usuario {
  id: string;
  email: string;
  nombre: string | null;
  rol: Rol;
  activo: boolean;
}

export interface NuevoUsuario {
  nombre: string;
  email: string;
  rol: Rol;
}