import { DOCUMENT, effect, inject, Injectable, signal } from '@angular/core';

const STORAGE_KEY = 'theme';

@Injectable({ providedIn: 'root' })
export class Theme {
  private readonly document = inject(DOCUMENT);
  readonly dark = signal(this.initial());

  constructor() {
    effect(() => {
      this.document.documentElement.classList.toggle('dark', this.dark());
      localStorage.setItem(STORAGE_KEY, this.dark() ? 'dark' : 'light');
    });
  }

  toggle() {
    this.dark.update((dark) => !dark);
  }

  private initial(): boolean {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return saved === 'dark';
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
  }
}
