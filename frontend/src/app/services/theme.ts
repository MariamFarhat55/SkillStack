import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private dark = false;

  constructor() {
    const saved = localStorage.getItem('theme');
    this.dark = saved === 'dark';
    this.applyTheme();
  }

  isDark() {
    return this.dark;
  }

  toggle() {
    this.dark = !this.dark;
    localStorage.setItem('theme', this.dark ? 'dark' : 'light');
    this.applyTheme();
    return this.dark;
  }

  private applyTheme() {
    document.body.setAttribute('data-theme', this.dark ? 'dark' : 'light');
  }
}