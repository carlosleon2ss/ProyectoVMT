import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import {
  Asignacion,
  Cliente,
  ClienteConDetalle,
  Contrato,
  NuevoClienteDTO
} from '../models/cliente.model';

@Injectable({ providedIn: 'root' })
export class ClientesService {
  // Descomenta estas dos líneas cuando conectes tu backend (.NET):
  // private http = inject(HttpClient);
  // private apiUrl = 'http://localhost:5000/api/clientes';

  private _clientes = signal<Cliente[]>([
    {
      id: '1',
      nombre: 'Banco Pacífico',
      sector: 'Banca',
      responsable: 'Ana Torres',
      telefono: '023001000',
      correo: 'atorres@bancopacifico.com',
      inicioRelacion: '2022-06-01',
      tarifaMensual: 4500,
      colaboradoresActivos: 3,
      iniciales: ['JP', 'ML', 'CR'],
      roles: ['Frontend', 'QA', 'Tech Lead'],
      venceFecha: '15 Ene 2027'
    },
    {
      id: '2',
      nombre: 'Seguros Equinoccial',
      sector: 'Seguros',
      responsable: 'Carlos Mendoza',
      telefono: '023002000',
      correo: 'cmendoza@seguros.com',
      inicioRelacion: '2023-09-10',
      tarifaMensual: 3200,
      colaboradoresActivos: 1,
      iniciales: ['AM'],
      roles: ['Backend'],
      estadoVencimiento: 'Por renovar'
    },
    {
      id: '3',
      nombre: 'Chubb',
      sector: 'Seguros',
      responsable: 'Andrés Villavicencio',
      telefono: '022550100',
      correo: 'avillavicencio@chubb.com',
      inicioRelacion: '2023-02-13',
      tarifaMensual: 4800,
      colaboradoresActivos: 2,
      iniciales: ['LG', 'DP'],
      roles: ['Backend', 'DevOps'],
      venceFecha: '30 Jun 2027'
    }
  ]);

  // Datos simulados del detalle (en el futuro los devuelve el backend)
  private detallesMock: Record<string, { asignaciones: Asignacion[]; contratos: Contrato[] }> = {
    '1': {
      asignaciones: [
        { id: 'a1', nombre: 'Juan Pérez', rol: 'Frontend', iniciales: 'JP', desde: '2023-01-10' },
        { id: 'a2', nombre: 'María López', rol: 'QA', iniciales: 'ML', desde: '2023-05-02' },
        { id: 'a3', nombre: 'Carlos Ruiz', rol: 'Tech Lead', iniciales: 'CR', desde: '2022-06-01' }
      ],
      contratos: [
        { id: 'c1', nombre: 'Contrato marco 2026', inicio: '2026-01-15', fin: '2027-01-15', estado: 'Por renovar' }
      ]
    },
    '3': {
      asignaciones: [
        { id: 'a4', nombre: 'Luis Granda', rol: 'Backend', iniciales: 'LG', desde: '2023-02-13' },
        { id: 'a5', nombre: 'Diana Paredes', rol: 'DevOps', iniciales: 'DP', desde: '2024-04-01' },
        { id: 'a6', nombre: 'Pablo Núñez', rol: 'Frontend', iniciales: 'PN', desde: '2023-02-13', hasta: '2024-03-31' },
        { id: 'a7', nombre: 'Sofía Vera', rol: 'QA', iniciales: 'SV', desde: '2023-08-01', hasta: '2025-01-31' }
      ],
      contratos: [
        { id: 'c2', nombre: 'Servicios de desarrollo', inicio: '2025-07-01', fin: '2027-06-30', estado: 'Vigente' }
      ]
    }
  };

  private _cargando = signal<boolean>(false);

  readonly clientes = this._clientes.asReadonly();
  readonly cargando = this._cargando.asReadonly();
  readonly totalActivos = computed(() => this._clientes().length);

  cargarClientes(): void {
    this._cargando.set(true);
    // FUTURO CON BD:
    // this.http.get<Cliente[]>(this.apiUrl).subscribe({
    //   next: (data) => { this._clientes.set(data); this._cargando.set(false); },
    //   error: () => this._cargando.set(false)
    // });
    this._cargando.set(false);
  }

  /** Devuelve el cliente con su detalle, o null si no existe. */
  obtenerDetalle(id: string): Observable<ClienteConDetalle | null> {
    // FUTURO CON BD (el backend responde 404 si no existe):
    // return this.http.get<ClienteConDetalle>(`${this.apiUrl}/${id}`).pipe(
    //   catchError(() => of(null))
    // );

    const cliente = this._clientes().find(c => c.id === id);
    if (!cliente) return of(null);

    const extra = this.detallesMock[id] ?? { asignaciones: [], contratos: [] };
    return of({ ...cliente, ...extra });
  }

  agregarCliente(dto: NuevoClienteDTO): void {
    // FUTURO CON BD:
    // this.http.post<Cliente>(this.apiUrl, dto).subscribe((creado) => {
    //   this._clientes.update(lista => [creado, ...lista]);
    // });

    const nuevo: Cliente = {
      ...dto,
      id: crypto.randomUUID(),
      colaboradoresActivos: 0,
      iniciales: [],
      roles: [],
      estadoVencimiento: 'Nuevo'
    };

    this._clientes.update(lista => [nuevo, ...lista]);
  }
}