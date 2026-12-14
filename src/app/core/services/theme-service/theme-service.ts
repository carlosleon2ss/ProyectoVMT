import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  isDark = signal<boolean>(false);

  constructor() {
    const savedTheme = localStorage.getItem('vmt-theme');
    this.isDark.set(savedTheme === 'dark');
    this.applyTheme();
  }

  toggleTheme(): void {
    this.isDark.update(dark => !dark);
    localStorage.setItem('vmt-theme', this.isDark() ? 'dark' : 'light');
    this.applyTheme();
  }

  private applyTheme(): void {
    document.documentElement.classList.toggle('dark-theme', this.isDark());
  }
}