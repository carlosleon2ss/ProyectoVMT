import { inject } from "@angular/core";
import { CanActivateFn, Router } from "@angular/router";
import { AuthService } from "../services/auth.service";

export const authGuard: CanActivateFn = async () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  const session = await auth.getSession();
  if (!session) return router.createUrlTree(['/login']);

  const perfil = await auth.getPerfil();
  if (!perfil?.activo) {
    await auth.logout();
    return router.createUrlTree(['/login'], { queryParams: { motivo: 'inactivo' } });
  }

  return true;
};