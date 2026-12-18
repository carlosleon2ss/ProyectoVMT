import { Component, inject, OnInit, signal } from '@angular/core';
import { AuthService, Perfil, Rol } from '../../../../core/services/auth.service';
import { UsuariosService } from '../../services/usuarios.services';
import { UsuarioModal } from '../../components/usuario-modal/usuario-modal';
import { Usuario } from '../../models/usuario.model';

const ROL_LABEL: Record<Rol, string> = {
  admin: 'Admin',
  gestor: 'Gestor',
  consulta: 'Consulta',
};

@Component({
  imports: [UsuarioModal],
  selector: 'app-usuarios-list',
  styleUrl: './usuarios-list.css',
  templateUrl: './usuarios-list.html',
})
export class UsuariosList implements OnInit {
  private usuariosService = inject(UsuariosService);
  protected auth = inject(AuthService);

  protected usuarios = signal<Perfil[]>([]);
  protected cargando = signal(true);
  protected error = signal<string | null>(null);
  mostrarModal = signal(false);

  mensaje = signal<{ tipo: 'ok' | 'error'; texto: string } | null>(null);
  cambiandoId = signal<string | null>(null);

  async ngOnInit() {
    await this.cargarUsuarios();
  }

  async cargarUsuarios() {
    this.cargando.set(true);
    this.error.set(null);
    try {
      const data = await this.usuariosService.listar();
      this.usuarios.set(data);
    } catch (err) {
      this.error.set('No se pudieron cargar los usuarios.');
      console.error(err);
    } finally {
      this.cargando.set(false);
    }
  }

  esUsuarioActual(u: Usuario) {
    return u.id === this.auth.perfil()?.id;
  }

  async onToggleEstado(u: Usuario) {
    if (this.esUsuarioActual(u)) return;

    const accion = u.activo ? 'desactivar' : 'activar';
    if (!confirm(`¿Seguro que quieres ${accion} a ${this.nombreVisible(u)}?`)) return;

    this.cambiandoId.set(u.id);
    this.mensaje.set(null);

    try {
      await this.usuariosService.cambiarEstado(u.id, !u.activo);
      await this.cargarUsuarios();
      this.mensaje.set({
        tipo: 'ok',
        texto: `Usuario ${u.activo ? 'desactivado' : 'activado'} correctamente`,
      });
    } catch (e: any) {
      this.mensaje.set({
        tipo: 'error',
        texto: e?.error?.error ?? 'No se pudo cambiar el estado',
      });
    } finally {
      this.cambiandoId.set(null);
    }
  }

  protected nombreVisible(u: Perfil): string {
    return u.nombre?.trim() || u.email.split('@')[0];
  }

  protected etiquetaRol(rol: Rol): string {
    return ROL_LABEL[rol];
  }

  protected abrirNuevoUsuario() {
    this.mostrarModal.set(true);
  }

  protected async onCreado() {
    this.mostrarModal.set(false);
    await this.cargarUsuarios();
  }
}