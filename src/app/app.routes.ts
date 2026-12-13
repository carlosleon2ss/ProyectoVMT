import { Routes } from '@angular/router';
import { MainLayoutComponent } from './core/components/main-layout/main-layout';
import { ColaboradoresList } from './features/colaboradores/pages/colaboradores-list/colaboradores-list';
import { ColaboradorDetail } from './features/colaboradores/pages/colaborador-detail/colaborador-detail';
import { ClientesList } from './features/clientes/pages/clientes-list/clientes-list';

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      {
        path: '',
        redirectTo: 'colaboradores',
        pathMatch: 'full'
      },
      {
        path: 'colaboradores',
        component: ColaboradoresList          // ← la lista (la tabla)
      },
      {
        path: 'colaboradores/:id',
        component: ColaboradorDetail          // ← el detalle (para después)
      },
      {
        path: 'clientes',
        component: ClientesList
      }
      
    ]
  }
];