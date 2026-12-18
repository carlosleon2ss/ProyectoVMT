import { Component, inject, output, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { UsuariosService } from '../../services/usuarios.services';
import { Rol } from '../../models/usuario.model';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-usuario-modal',
  styleUrl: './usuario-modal.css',
  templateUrl: './usuario-modal.html',
})
export class UsuarioModal {
  private fb = inject(FormBuilder);
  private usuariosService = inject(UsuariosService);

  cerrar = output<void>();
  creado = output<void>();

  enviando = signal(false);
  error = signal<string | null>(null);

  form = this.fb.nonNullable.group({
    nombre: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    rol: ['consulta' as Rol, Validators.required],
  });

  async guardar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.enviando.set(true);
    this.error.set(null);
    try {
      await this.usuariosService.invitar(this.form.getRawValue());
      this.creado.emit();
    } catch (e: any) {
      this.error.set(e?.error?.error ?? 'No se pudo crear el usuario');
    } finally {
      this.enviando.set(false);
    }
  }
}
