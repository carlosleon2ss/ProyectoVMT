import { Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map, switchMap } from 'rxjs';
import { ClientesService } from '../../services/clientes';

type Pestana = 'general' | 'financiero' | 'activos' | 'historial' | 'contratos';

@Component({
  selector: 'app-cliente-detalle',
  standalone: true,
  imports: [RouterLink, CurrencyPipe],
  templateUrl: './cliente-detalle.html',
  styleUrl: './cliente-detalle.css'
})
export class ClienteDetalle {
  private route = inject(ActivatedRoute);
  private clientesService = inject(ClientesService);

  pestanaActiva = signal<Pestana>('general');

  /**
   * undefined = cargando · null = no existe · objeto = listo.
   * Se actualiza solo si cambia el :id de la URL.
   */
  cliente = toSignal(
    this.route.paramMap.pipe(
      map(params => params.get('id') ?? ''),
      switchMap(id => this.clientesService.obtenerDetalle(id))
    )
  );

  activos = computed(() => this.cliente()?.asignaciones.filter(a => !a.hasta) ?? []);
  historial = computed(() => this.cliente()?.asignaciones.filter(a => !!a.hasta) ?? []);
  contratos = computed(() => this.cliente()?.contratos ?? []);

  pestanas = computed<{ id: Pestana; etiqueta: string }[]>(() => [
    { id: 'general', etiqueta: 'General' },
    { id: 'financiero', etiqueta: 'Financiero' },
    { id: 'activos', etiqueta: `Activos (${this.activos().length})` },
    { id: 'historial', etiqueta: `Historial (${this.historial().length})` },
    { id: 'contratos', etiqueta: `Contratos (${this.contratos().length})` }
  ]);
}