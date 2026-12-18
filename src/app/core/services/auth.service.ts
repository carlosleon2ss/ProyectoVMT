import { Injectable, computed, inject, signal } from '@angular/core';
import { SupabaseService } from './supabase.service';
import { Rol } from '../../features/usuarios/models/usuario.model';

export type { Rol };

export interface Perfil {
  id: string;
  email: string;
  nombre: string | null;
  rol: Rol;
  activo: boolean;
}

// <-- Nueva clase de error exportada
export class UsuarioInactivoError extends Error {
  constructor() {
    super('Usuario inactivo');
  }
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

  /** Token JWT de la sesión actual (para el interceptor HTTP) */
  readonly accessToken = signal<string | null>(null);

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
      this.accessToken.set(session?.access_token ?? null);

      if (session?.user) {
        // setTimeout evita un bloqueo conocido de supabase-js:
        // no se deben hacer otras llamadas a Supabase dentro de este callback.
        setTimeout(() => this.cargarPerfil(session.user.id, session.user.email ?? ''), 0);
      } else {
        this.perfil.set(null);
      }
    });
  }

  // <-- Actualizado: comprueba activo justo después de autenticar
  async login(email: string, password: string) {
    const { data, error } = await this.supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;

    const perfil = await this.cargarPerfil(data.user.id, data.user.email ?? '');
    if (!perfil || !perfil.activo) {
      await this.logout();
      throw new UsuarioInactivoError();
    }
  }

  async logout() {
    await this.supabase.auth.signOut();
    this.perfil.set(null);
    this.accessToken.set(null);
  }

  async getSession() {
    const { data } = await this.supabase.auth.getSession();
    return data.session;
  }

  // <-- Nuevo método público
  async getPerfil(): Promise<Perfil | null> {
    const actual = this.perfil();
    if (actual) return actual;

    const session = await this.getSession();
    if (!session) return null;
    return this.cargarPerfil(session.user.id, session.user.email ?? '');
  }

  // <-- Simplificado usando getPerfil()
  async getRol(): Promise<Rol | null> {
    return (await this.getPerfil())?.rol ?? null;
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

  async establecerPassword(password: string) {
    const { error } = await this.supabase.auth.updateUser({ password });
    if (error) throw error;
  }
}