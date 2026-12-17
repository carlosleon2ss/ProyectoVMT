import { Injectable, inject } from '@angular/core';
import { SupabaseService } from '../../../core/services/supabase.service';
import { Perfil, Rol } from '../../../core/services/auth.service';


@Injectable({ providedIn: 'root' })
export class UsuariosService {
  private supabase = inject(SupabaseService).client;

  async listar(): Promise<Perfil[]> {
    const { data, error } = await this.supabase
      .from('profiles')
      .select('id, email, nombre, rol, activo')
      .order('created_at', { ascending: true });

    if (error) throw error;
    return (data ?? []) as Perfil[];
  }

  async actualizarRol(id: string, rol: Rol) {
    const { error } = await this.supabase
      .from('profiles')
      .update({ rol })
      .eq('id', id);

    if (error) throw error;
  }

  async cambiarEstado(id: string, activo: boolean) {
    const { error } = await this.supabase
      .from('profiles')
      .update({ activo })
      .eq('id', id);

    if (error) throw error;
  }
}