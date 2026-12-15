import { Component, input, output } from '@angular/core';
import { Cliente } from '../../models/cliente.model';

@Component({
  selector: 'app-cliente-card',
  standalone: true,
  template: `
    <article
      class="client-card"
      role="link"
      tabindex="0"
      [attr.aria-label]="'Ver detalle de ' + cliente().nombre"
      (click)="seleccionar.emit(cliente())"
      (keydown.enter)="seleccionar.emit(cliente())"
      (keydown.space)="$event.preventDefault(); seleccionar.emit(cliente())">
      <div class="card-top">
        <div class="card-badge-icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect>
            <path d="M9 22v-4h6v4"></path>
            <path d="M8 6h.01M16 6h.01M8 10h.01M16 10h.01"></path>
          </svg>
        </div>
        <div class="card-titles">
          <h2>{{ cliente().nombre }}</h2>
          <span>{{ cliente().sector }}</span>
        </div>
      </div>

      <div class="card-metrics">
        <div>
          <div class="metric-number">{{ cliente().colaboradoresActivos }}</div>
          <div class="metric-label">
            {{ cliente().colaboradoresActivos === 1 ? 'colaborador activo' : 'colaboradores activos' }}
          </div>
        </div>

        <div class="avatars">
          @for (ini of cliente().iniciales; track $index) {
            <span class="avatar-circle">{{ ini }}</span>
          }
        </div>
      </div>

      <div class="roles-list">
        @for (rol of cliente().roles; track rol) {
          <span class="role-chip">{{ rol }}</span>
        }
      </div>

      <div class="card-footer">
        @if (cliente().estadoVencimiento) {
          <span class="due-pill">{{ cliente().estadoVencimiento }}</span>
        } @else {
          <span class="due-date">Vence {{ cliente().venceFecha }}</span>
        }
        <span class="detail-link">Ver detalle →</span>
      </div>
    </article>
  `,
  styleUrl: './cliente-card.css'
})
export class ClienteCard {
  cliente = input.required<Cliente>();
  seleccionar = output<Cliente>();
}