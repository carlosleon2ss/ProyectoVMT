import { Injectable, computed, inject, signal } from '@angular/core';
import { SupabaseService } from './supabase.service';
import { Rol } from '../../features/usuarios/models/usuario.model';

export type {Rol};


export interface Perfil {
  id: string;
  email: string;
  nombre: string | null;
  rol: Rol;
  activo: boolean;
}

const ROL_LABEL: Record<Rol, string> = {
  admin: 'Admin',
  gestor: 'Gestor',
  consulta: 'Consulta',
 
};

@Injectable({ providedIn: 'root' })
export class AuthService {
  private supabase = inject(SupabaseService).client;

  /** Perfil del usuario logueado (null si no hay sesión o aún carga) */
  readonly perfil = signal<Perfil | null>(null);

  readonly nombreVisible = computed(() => {
    const p = this.perfil();
    return p?.nombre?.trim() || p?.email?.split('@')[0] || '';
  });

  readonly rolLabel = computed(() => {
    const p = this.perfil();
    return p ? ROL_LABEL[p.rol] : '';
  });

  readonly iniciales = computed(() =>
    this.nombreVisible().slice(0, 2).toUpperCase()
  );

  constructor() {
    this.supabase.auth.onAuthStateChange((evento, session) => {
      if (session?.user) {
        // setTimeout evita un bloqueo conocido de supabase-js:
        // no se deben hacer otras llamadas a Supabase dentro de este callback.
        setTimeout(() => this.cargarPerfil(session.user.id, session.user.email ?? ''), 0);
      } else {
        this.perfil.set(null);
      }
    });
  }

  async login(email: string, password: string) {
    const { error } = await this.supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
  }

  async logout() {
    await this.supabase.auth.signOut();
    this.perfil.set(null);
  }

  async getSession() {
    const { data } = await this.supabase.auth.getSession();
    return data.session;
  }

  async getRol(): Promise<Rol | null> {
    const actual = this.perfil();
    if (actual) return actual.rol;

    const session = await this.getSession();
    if (!session) return null;
    const perfil = await this.cargarPerfil(session.user.id, session.user.email ?? '');
    return perfil?.rol ?? null;
  }

  private async cargarPerfil(id: string, emailSesion: string): Promise<Perfil | null> {
    const { data, error } = await this.supabase
      .from('profiles')
      .select('id, email, nombre, rol, activo')
      .eq('id', id)
      .single();

    if (error || !data) {
      console.error('No se pudo cargar el perfil', error);
      // Fallback para no dejar el header vacío
      this.perfil.set({ id, email: emailSesion, nombre: null, rol: 'consulta', activo: true });
      return null;
    }

    this.perfil.set(data as Perfil);
    return data as Perfil;
  }
}