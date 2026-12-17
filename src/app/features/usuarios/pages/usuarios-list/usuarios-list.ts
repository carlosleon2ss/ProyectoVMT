import { Component, inject, OnInit, signal } from '@angular/core';
import { Perfil, Rol } from '../../../../core/services/auth.service';
import { UsuariosService } from '../../services/usuarios.services';


const ROL_LABEL: Record<Rol, string> = {
  admin: 'Admin',
  gestor: 'Gestor',
  consulta: 'Consulta',
};

@Component({
  imports: [],
  selector: 'app-usuarios-list',
  styleUrl: './usuarios-list.css',
  templateUrl: './usuarios-list.html',
})
export class UsuariosList implements OnInit {
 private usuariosService = inject(UsuariosService);

  protected usuarios = signal<Perfil[]>([]);
  protected cargando = signal(true);
  protected error = signal<string | null>(null);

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

  protected nombreVisible(u: Perfil): string {
    return u.nombre?.trim() || u.email.split('@')[0];
  }

  protected etiquetaRol(rol: Rol): string {
    return ROL_LABEL[rol];
  }

  protected abrirNuevoUsuario() {
    // Aquí abriremos el modal en el siguiente paso
    console.log('Abrir modal de nuevo usuario');
  }


}
