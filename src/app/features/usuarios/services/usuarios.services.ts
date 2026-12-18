import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { SupabaseService } from '../../../core/services/supabase.service';
import { Perfil, Rol } from '../../../core/services/auth.service';
import { environment } from '../../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class UsuariosService {
  private supabase = inject(SupabaseService).client;
  private http = inject(HttpClient);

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
    return firstValueFrom(
    this.http.post(`${environment.apiUrl}/api/usuarios/${id}/estado`, { activo })
  );
  }

  invitar(datos: { nombre: string; email: string; rol: Rol }) {
    return firstValueFrom(
      this.http.post<{ ok: boolean; id: string }>(
        `${environment.apiUrl}/api/usuarios/invitar`,
        datos
      )
    );
  }
}