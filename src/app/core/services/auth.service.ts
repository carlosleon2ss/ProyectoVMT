import { inject, Injectable } from "@angular/core";
import { SupabaseService } from "./supabase.service";

export type Rol = 'admin' | 'rrhh' | 'lider' | 'colaborador';

export interface Perfil {
  id: string;
  email: string;
  nombre: string | null;
  rol: Rol;
  activo: boolean;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private supabase = inject(SupabaseService).client;

  async login(email: string, password: string) {
    const { error } = await this.supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
  }

  async getSession() {
    const { data } = await this.supabase.auth.getSession();
    return data.session;
  }

  async getRol() {
    const session = await this.getSession();
    if (!session) return null;
    const { data } = await this.supabase
      .from('profiles').select('rol').eq('id', session.user.id).single();
    return data?.rol ?? null;
  }

  logout() {
    return this.supabase.auth.signOut();
  }
}