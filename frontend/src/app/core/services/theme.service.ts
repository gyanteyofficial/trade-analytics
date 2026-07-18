import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private _isDark = signal(false);
  isDark = this._isDark.asReadonly();

  initTheme(): void {
    const saved = localStorage.getItem('ta_theme');
    if (saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      this._isDark.set(true);
      document.documentElement.classList.add('dark-theme');
    }
  }

  toggleTheme(): void {
    const next = !this._isDark();
    this._isDark.set(next);
    document.documentElement.classList.toggle('dark-theme', next);
    localStorage.setItem('ta_theme', next ? 'dark' : 'light');
  }
}
