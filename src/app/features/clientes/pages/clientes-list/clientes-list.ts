import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ClienteCard } from '../../components/cliente-card/cliente-card';
import { ClientesTable } from '../../components/clientes-table/clientes-table';
import { ClienteModal } from '../../components/cliente-modal/cliente-modal';
import { ClientesService } from '../../services/clientes';
import { Cliente, NuevoClienteDTO } from '../../models/cliente.model';  

@Component({
  selector: 'app-clientes-list',
  standalone: true,
  imports: [ClienteCard, ClientesTable, ClienteModal],
  templateUrl: './clientes-list.html',
  styleUrl: './clientes-list.css'
})
export class ClientesList {
  protected clientesService = inject(ClientesService);

  terminoBusqueda = signal('');
  vistaActual = signal<'tarjetas' | 'lista'>('tarjetas');
  modalAbierto = signal(false);

  clientesFiltrados = computed(() => {
    const termino = this.terminoBusqueda().toLowerCase().trim();
    const lista = this.clientesService.clientes();

    if (!termino) return lista;

    return lista.filter(c =>
      c.nombre.toLowerCase().includes(termino) ||
      c.sector.toLowerCase().includes(termino) ||
      c.responsable.toLowerCase().includes(termino)
    );
  });

  onGuardarCliente(nuevoCliente: NuevoClienteDTO): void {
    this.clientesService.agregarCliente(nuevoCliente);
    this.modalAbierto.set(false);
  }

  verDetalle(cliente: Cliente): void {
    console.log('Cliente seleccionado:', cliente);
  }
}