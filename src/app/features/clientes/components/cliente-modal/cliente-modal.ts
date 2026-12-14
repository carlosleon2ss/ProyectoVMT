import { Component, inject, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { NuevoClienteDTO } from '../../models/cliente.model';

@Component({
  selector: 'app-cliente-modal',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <div class="modal-backdrop" (click)="cerrar.emit()">
      <div class="modal-card" (click)="$event.stopPropagation()">
        <div class="modal-header">
          <h2>Nuevo cliente</h2>
          <button type="button" class="close-btn" (click)="cerrar.emit()" aria-label="Cerrar">×</button>
        </div>

        <form [formGroup]="clienteForm" (ngSubmit)="onSubmit()" class="modal-form">
          <div class="form-group">
            <label for="nombre">Nombre *</label>
            <input id="nombre" type="text" formControlName="nombre" />
            @if (clienteForm.controls.nombre.touched && clienteForm.controls.nombre.invalid) {
              <small class="error-text">El nombre es obligatorio.</small>
            }
          </div>

          <div class="form-group">
            <label for="sector">Industria / sector</label>
            <input id="sector" type="text" formControlName="sector" placeholder="Banca, Seguros, Retail..." />
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="responsable">Responsable</label>
              <input id="responsable" type="text" formControlName="responsable" />
            </div>
            <div class="form-group">
              <label for="telefono">Teléfono</label>
              <input id="telefono" type="text" formControlName="telefono" />
            </div>
          </div>

          <div class="form-group">
            <label for="correo">Correo *</label>
            <input id="correo" type="email" formControlName="correo" />
            @if (clienteForm.controls.correo.touched && clienteForm.controls.correo.invalid) {
              <small class="error-text">Ingresa un correo válido.</small>
            }
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="inicioRelacion">Inicio de relación</label>
              <input id="inicioRelacion" type="date" formControlName="inicioRelacion" />
            </div>
            <div class="form-group">
              <label for="tarifaMensual">Tarifa mensual (USD)</label>
              <input id="tarifaMensual" type="number" formControlName="tarifaMensual" />
            </div>
          </div>

          <div class="modal-footer">
            <button type="button" class="btn-cancel" (click)="cerrar.emit()">Cancelar</button>
            <button type="submit" class="btn-submit">Guardar cliente</button>
          </div>
        </form>
      </div>
    </div>
  `,
  styleUrl: './cliente-modal.css'
})
export class ClienteModal {
  private fb = inject(FormBuilder);

  cerrar = output<void>();
  guardar = output<NuevoClienteDTO>();

  clienteForm = this.fb.nonNullable.group({
    nombre: ['', Validators.required],
    sector: [''],
    responsable: [''],
    telefono: [''],
    correo: ['', [Validators.required, Validators.email]],
    inicioRelacion: [''],
    tarifaMensual: [0]
  });

  onSubmit(): void {
    if (this.clienteForm.invalid) {
      this.clienteForm.markAllAsTouched();
      return;
    }
    this.guardar.emit(this.clienteForm.getRawValue());
  }
}