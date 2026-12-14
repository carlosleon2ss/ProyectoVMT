import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

export interface Cliente {
  id: string;
  nombre: string;
  sector: string;
  responsable: string;
  telefono: string;
  correo: string;
  inicioRelacion: string;
  venceFecha: string;
  tarifaMensual: number;
  colaboradoresActivos: number;
  iniciales: string[];
  roles: string[];
  estadoVencimiento?: string;
}

@Component({
  selector: 'app-clientes-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './clientes-list.html',
  styleUrl: './clientes-list.css'
})
export class ClientesList {
  private fb = inject(FormBuilder);

  vistaActual: 'tarjetas' | 'lista' = 'tarjetas';
  terminoBusqueda = '';
  modalAbierto = false;

clientes: Cliente[] = [
    {
      id: 'c-001',
      nombre: 'Banco Guayaquil',
      sector: 'Banca',
      responsable: 'Valeria Mendoza',
      telefono: '+593 99 412 3301',
      correo: 'vmendoza@bancoguayaquil.ec',
      inicioRelacion: '2026-02-10',
      venceFecha: '2027-01-02',
      tarifaMensual: 5400,
      colaboradoresActivos: 2,
      iniciales: ['MG', 'VP'],
      roles: ['Full Stack Developer', 'Data Engineer'],
      estadoVencimiento: 'Vence en 18 días'
    },
    {
      id: 'c-002',
      nombre: 'Banco del Pacífico',
      sector: 'Banca',
      responsable: 'Diego Villamar',
      telefono: '+593 98 701 9920',
      correo: 'dvillamar@bancopacifico.ec',
      inicioRelacion: '2026-02-23',
      venceFecha: '2027-02-23',
      tarifaMensual: 7200,
      colaboradoresActivos: 2,
      iniciales: ['RS', 'GO'],
      roles: ['Backend Developer', 'UX Designer']
    }
  ];

  clienteForm = this.fb.group({
    nombre: ['', [Validators.required, Validators.minLength(2)]],
    sector: [''],
    responsable: [''],
    telefono: [''],
    correo: ['', [Validators.required, Validators.email]],
    inicioRelacion: ['2026-12-13'],
    tarifaMensual: [4800, [Validators.min(0)]]
  });

  get clientesFiltrados(): Cliente[] {
    const q = this.terminoBusqueda.trim().toLowerCase();
    if (!q) return this.clientes;

    return this.clientes.filter(
      (c) =>
        c.nombre.toLowerCase().includes(q) ||
        c.sector.toLowerCase().includes(q) ||
        c.responsable.toLowerCase().includes(q)
    );
  }

  cambiarVista(vista: 'tarjetas' | 'lista'): void {
    this.vistaActual = vista;
  }

  onBuscar(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.terminoBusqueda = input.value;
  }

  abrirModal(): void {
    this.clienteForm.reset({
      nombre: '',
      sector: '',
      responsable: '',
      telefono: '',
      correo: '',
      inicioRelacion: '2026-12-13',
      tarifaMensual: 4800
    });
    this.modalAbierto = true;
  }

  cerrarModal(): void {
    this.modalAbierto = false;
  }

  guardarCliente(): void {
    if (this.clienteForm.invalid) {
      this.clienteForm.markAllAsTouched();
      return;
    }

    const v = this.clienteForm.getRawValue();
    const nuevoId = `c-00${this.clientes.length + 1}`;
    const fechaBase = v.inicioRelacion || '2026-12-13';
    const [anio, mes, dia] = fechaBase.split('-').map(Number);
    const vence = `${(anio || 2026) + 1}-${String(mes || 12).padStart(2, '0')}-${String(dia || 13).padStart(2, '0')}`;

    const nuevoCliente: Cliente = {
      id: nuevoId,
      nombre: (v.nombre ?? '').trim(),
      sector: (v.sector ?? '').trim() || 'General',
      responsable: (v.responsable ?? '').trim() || 'Por asignar',
      telefono: (v.telefono ?? '').trim() || 'Sin registro',
      correo: (v.correo ?? '').trim(),
      inicioRelacion: fechaBase,
      venceFecha: vence,
      tarifaMensual: Number(v.tarifaMensual) || 0,
      colaboradoresActivos: 1,
      iniciales: ['NV'],
      roles: ['Full Stack Developer']
    };

    this.clientes = [nuevoCliente, ...this.clientes];
    this.cerrarModal();
  }
}