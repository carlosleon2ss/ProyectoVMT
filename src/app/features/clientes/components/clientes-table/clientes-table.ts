import { Component, input, output } from '@angular/core';
import { Cliente } from '../../models/cliente.model';

@Component({
  selector: 'app-clientes-table',
  standalone: true,
  template: `
    <div class="table-wrap">
      <table class="clients-table">
        <thead>
          <tr>
            <th>Cliente</th>
            <th>Sector</th>
            <th>Responsable</th>
            <th>Colaboradores</th>
            <th>Tarifa mensual</th>
            <th>Vencimiento</th>
          </tr>
        </thead>
        <tbody>
          @for (cliente of clientes(); track cliente.id) {
            <tr
              tabindex="0"
              [attr.aria-label]="'Ver detalle de ' + cliente.nombre"
              (click)="seleccionar.emit(cliente)"
              (keydown.enter)="seleccionar.emit(cliente)">
              <td><strong>{{ cliente.nombre }}</strong></td>
              <td>{{ cliente.sector }}</td>
              <td>{{ cliente.responsable }}</td>
              <td>{{ cliente.colaboradoresActivos }}</td>
              <td>\${{ cliente.tarifaMensual }}</td>
              <td>{{ cliente.estadoVencimiento || cliente.venceFecha }}</td>
            </tr>
          } @empty {
            <tr>
              <td colspan="6" class="empty-msg">No se encontraron clientes con ese criterio.</td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
  styleUrl: './clientes-table.css'
})
export class ClientesTable {
  clientes = input.required<Cliente[]>();
  seleccionar = output<Cliente>();
}