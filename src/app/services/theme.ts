import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private isDarkSubject = new BehaviorSubject<boolean>(false);
  isDark$ = this.isDarkSubject.asObservable();

  constructor() {
    const saved = localStorage.getItem('theme');
    const isDark = saved === 'dark';
    this.setDarkMode(isDark);
  }

  setDarkMode(isDark: boolean): void {
    this.isDarkSubject.next(isDark);
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    if (isDark) {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }
  }

  toggle(): void {
    this.setDarkMode(!this.isDarkSubject.value);
  }
}
