import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Cliente, NuevoClienteDTO } from '../models/cliente.model';

@Injectable({ providedIn: 'root' })
export class ClientesService {
  // Descomenta estas dos líneas cuando conectes tu backend:
  // private http = inject(HttpClient);
  // private apiUrl = 'http://localhost:3000/api/clientes';

  private _clientes = signal<Cliente[]>([
    {
      id: '1',
      nombre: 'Banco Pacífico',
      sector: 'Banca',
      responsable: 'Ana Torres',
      correo: 'atorres@bancopacifico.com',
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
      correo: 'cmendoza@seguros.com',
      tarifaMensual: 3200,
      colaboradoresActivos: 1,
      iniciales: ['AM'],
      roles: ['Backend'],
      estadoVencimiento: 'Por renovar'
    }
  ]);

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