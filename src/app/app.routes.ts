import { Routes } from '@angular/router';
import { MainLayoutComponent } from './core/components/main-layout/main-layout';
import { ColaboradoresList } from './features/colaboradores/pages/colaboradores-list/colaboradores-list';
import { ColaboradorDetail } from './features/colaboradores/pages/colaborador-detail/colaborador-detail';
import { ClientesList } from './features/clientes/pages/clientes-list/clientes-list';
import { TecnologiasList } from './features/tecnologias/pages/tecnologias-list/tecnologias-list';
import { UsuariosList } from './features/usuarios/pages/usuarios-list/usuarios-list';
import { ReportesList } from './features/reportes/pages/reportes-list/reportes-list';
import { AnalisisHome } from './features/analisis/pages/analisis-home/analisis-home';
import { EvaluacionesList } from './features/evaluaciones/pages/evaluaciones-list/evaluaciones-list';
import { PlanCarreraList } from './features/plan-carrera/pages/plan-carrera-list/plan-carrera-list';
import { DashboardHome } from './features/dashboard/pages/dashboard-home/dashboard-home';
import { ClienteDetalle } from './features/clientes/pages/cliente-detalle/cliente-detalle';
import { Login } from './features/auth/login/login';
import { authGuard } from './core/guards/auth.guard';
import { guestGuard } from './core/guards/guest.guard';
import { roleGuard } from './core/guards/role.guard';
import { EstablecerPassword } from './features/auth/establecer-password/establecer-password';

export const routes: Routes = [
  {
    path: 'login',
    canActivate: [guestGuard],          // ← era authGuard
    component: Login,
  },
  {
    path: 'establecer-password',
    component: EstablecerPassword,
  },
  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardHome },
      { path: 'colaboradores', component: ColaboradoresList },
      { path: 'colaboradores/:id', component: ColaboradorDetail },
      { path: 'clientes', component: ClientesList },
      { path: 'clientes/:id', component: ClienteDetalle },
      { path: 'plan-carrera', component: PlanCarreraList },
      { path: 'evaluaciones', component: EvaluacionesList },
      { path: 'analisis', component: AnalisisHome },
      { path: 'reportes', component: ReportesList },
      {
        path: 'usuarios',
        component: UsuariosList,
        canActivate: [roleGuard],
        data: { roles: ['admin'] },
      },
      {
        path: 'tecnologias',
        component: TecnologiasList,
        canActivate: [roleGuard],
        data: { roles: ['admin'] },
      },
    ],
  },
  { path: '**', redirectTo: '' },
];