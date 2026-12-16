import { Component, inject } from '@angular/core';
import { ThemeService } from '../../services/theme-service/theme-service';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  protected themeService = inject(ThemeService);
  private auth = inject(AuthService);
  private router = inject(Router);

  async cerrarSesion() {
    await this.auth.logout();
    await this.router.navigate(['/login']);
  }
}
