import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService, UsuarioInactivoError } from '../../../core/services/auth.service';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login implements OnInit {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  cargando = signal(false);
  error = signal<string | null>(null);
  verPassword = signal(false);

  form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  ngOnInit() {
    if (this.route.snapshot.queryParamMap.get('motivo') === 'inactivo') {
      this.error.set('Tu cuenta está inactiva. Contacta al administrador.');
    }
  }

  async iniciarSesion() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.cargando.set(true);
    this.error.set(null);

    try {
      const { email, password } = this.form.getRawValue();
      await this.auth.login(email, password);
      await this.router.navigate(['/dashboard']);
    } catch (e: any) {
      const inactivo =
        e instanceof UsuarioInactivoError ||
        e?.code === 'user_banned' ||
        /banned/i.test(e?.message ?? '');

      this.error.set(
        inactivo
          ? 'Tu cuenta está inactiva. Contacta al administrador.'
          : 'Credenciales inválidas'
      );
    } finally {
      this.cargando.set(false);
    }
  }
}