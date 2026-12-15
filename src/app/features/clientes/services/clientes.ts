import { Injectable, signal, computed, inject } from '@angular/core';
import { Observable, from, map, catchError, of } from 'rxjs';
import { SupabaseService } from '../../../core/services/supabase.service';
import {
  Asignacion,
  Cliente,
  ClienteConDetalle,
  Contrato,
  NuevoClienteDTO
} from '../models/cliente.model';

@Injectable({ providedIn: 'root' })
export class ClientesService {
  private supabase = inject(SupabaseService).client;

  private _clientes = signal<Cliente[]>([]);
  private _cargando = signal<boolean>(false);

  readonly clientes = this._clientes.asReadonly();
  readonly cargando = this._cargando.asReadonly();
  readonly totalActivos = computed(() => this._clientes().length);

  constructor() {
    this.cargarClientes();
  }

  async cargarClientes(): Promise<void> {
    this._cargando.set(true);

    const { data, error } = await this.supabase
      .from('vista_clientes_resumen')
      .select('*');

    if (error) {
      console.error('Error al cargar clientes:', error.message);
      this._cargando.set(false);
      return;
    }

    const mapeados: Cliente[] = (data ?? []).map((row: any) => ({
      ...row,
      tarifaMensual: Number(row.tarifaMensual ?? 0),
      estadoVencimiento: this.calcularEstadoVencimiento(row.venceFecha, row.inicioRelacion)
    }));

    this._clientes.set(mapeados);
    this._cargando.set(false);
  }

  /** Devuelve el cliente con sus asignaciones (activas e históricas) y contratos desde Supabase. */
  obtenerDetalle(id: string): Observable<ClienteConDetalle | null> {
    const consulta = this.supabase
      .from('clientes')
      .select(`
        *,
        cliente_colaboradores (
          id,
          rol_en_proyecto,
          fecha_inicio,
          fecha_fin,
          activo,
          colaboradores (
            nombre_completo,
            iniciales
          )
        ),
        contratos (
          id,
          nombre,
          inicio,
          fin,
          estado
        )
      `)
      .eq('id', id)
      .maybeSingle();

    return from(consulta).pipe(
      map(({ data, error }) => {
        if (error || !data) return null;

        const asignaciones: Asignacion[] = (data.cliente_colaboradores ?? []).map((cc: any) => ({
          id: cc.id,
          nombre: cc.colaboradores?.nombre_completo ?? 'Sin nombre',
          rol: cc.rol_en_proyecto,
          iniciales: cc.colaboradores?.iniciales ?? '--',
          desde: cc.fecha_inicio,
          ...(cc.fecha_fin ? { hasta: cc.fecha_fin } : {})
        }));

        const activos = (data.cliente_colaboradores ?? []).filter((cc: any) => cc.activo);

        const contratos: Contrato[] = (data.contratos ?? []).map((c: any) => ({
          id: c.id,
          nombre: c.nombre,
          inicio: c.inicio,
          fin: c.fin,
          estado: c.estado
        }));

        return {
          id: data.id,
          nombre: data.nombre,
          sector: data.sector ?? '',
          responsable: data.responsable ?? '',
          telefono: data.telefono ?? '',
          correo: data.correo,
          inicioRelacion: data.inicio_relacion ?? '',
          tarifaMensual: Number(data.tarifa_mensual ?? 0),
          venceFecha: data.vence_fecha ?? '',
          colaboradoresActivos: activos.length,
          iniciales: activos.map((cc: any) => cc.colaboradores?.iniciales ?? '--'),
          roles: [...new Set<string>(activos.map((cc: any) => cc.rol_en_proyecto))],
          estadoVencimiento: this.calcularEstadoVencimiento(data.vence_fecha, data.inicio_relacion),
          asignaciones,
          contratos
        } as ClienteConDetalle;
      }),
      catchError(() => of(null))
    );
  }

  async agregarCliente(dto: NuevoClienteDTO): Promise<void> {
    const { error } = await this.supabase.from('clientes').insert({
      nombre: dto.nombre,
      sector: dto.sector,
      responsable: dto.responsable,
      telefono: dto.telefono || null,
      correo: dto.correo,
      inicio_relacion: dto.inicioRelacion || null,
      tarifa_mensual: dto.tarifaMensual
    });

    if (error) {
      console.error('Error al crear cliente:', error.message);
      return;
    }

    await this.cargarClientes();
  }

  private calcularEstadoVencimiento(venceFecha?: string, inicioRelacion?: string): string {
    if (!venceFecha) {
      return inicioRelacion ? `Inicio: ${inicioRelacion}` : 'Nuevo';
    }

    const hoy = new Date();
    const vence = new Date(venceFecha);
    const diffDias = Math.ceil((vence.getTime() - hoy.getTime()) / (1000 * 60 * 60 * 24));

    if (diffDias < 0) return 'Vencido';
    if (diffDias <= 30) return 'Por renovar';
    return `Vence: ${venceFecha}`;
  }
}