import { inject } from "@angular/core";
import { CanActivateFn, Router } from "@angular/router";
import { AuthService } from "../services/auth.service";

export const roleGuard: CanActivateFn = async (route) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const roles = route.data['roles'] as string[];
  const rol = await auth.getRol();           // lee de profiles
  return rol && roles.includes(rol) ? true : router.createUrlTree(['/dashboard']);
};