import { Component, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

function coinciden(control: AbstractControl): ValidationErrors | null {
  const p = control.get('password')?.value;
  const c = control.get('confirmar')?.value;
  return p === c ? null : { noCoinciden: true };
}

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-establecer-password',
  styleUrl: './establecer-password.css',
  templateUrl: './establecer-password.html',
})
export class EstablecerPassword {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);

  verificando = signal(true);
  enlaceInvalido = signal(false);
  enviando = signal(false);
  error = signal<string | null>(null);

  form = this.fb.nonNullable.group(
    {
      password: ['', [Validators.required, Validators.minLength(8)]],
      confirmar: ['', Validators.required],
    },
    { validators: coinciden }
  );

  async ngOnInit() {
    // Si el enlace venció o ya se usó, Supabase manda el error en el hash
    if (window.location.hash.includes('error=')) {
      this.enlaceInvalido.set(true);
      this.verificando.set(false);
      return;
    }

    // getSession espera a que supabase-js termine de procesar la URL
    const session = await this.auth.getSession();
    this.enlaceInvalido.set(!session);
    this.verificando.set(false);
  }

  async guardar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.enviando.set(true);
    this.error.set(null);
    try {
      await this.auth.establecerPassword(this.form.getRawValue().password);
      await this.router.navigate(['/dashboard']);
    } catch {
      this.error.set('No se pudo guardar la contraseña. Intenta de nuevo.');
    } finally {
      this.enviando.set(false);
    }
  }
}
