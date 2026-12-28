import { Component, inject, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { errorMessage } from '../core/api-error';
import { Session } from '../core/session';
import { Theme } from '../core/theme';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet],
  template: `
    <header class="border-b bg-card">
      <div class="mx-auto flex h-14 max-w-2xl items-center gap-1 px-4">
        <span class="mr-auto truncate font-medium">Hola, {{ session.user()?.username }}</span>
        <button type="button" class="btn-ghost" (click)="theme.toggle()">
          {{ theme.dark() ? 'Tema claro' : 'Tema oscuro' }}
        </button>
        <button type="button" class="btn-ghost" (click)="logout()">Salir</button>
      </div>
    </header>
    <main class="mx-auto max-w-2xl px-4 py-8">
      @if (error(); as message) {
        <p role="alert" class="mb-6 text-sm text-destructive">{{ message }}</p>
      }
      <router-outlet />
    </main>
  `,
})
export class AppLayout {
  protected readonly session = inject(Session);
  protected readonly theme = inject(Theme);
  protected readonly error = signal<string | null>(null);
  private readonly router = inject(Router);

  protected async logout() {
    this.error.set(null);
    try {
      await this.session.logout();
      await this.router.navigateByUrl('/login');
    } catch (error) {
      this.error.set(errorMessage(error));
    }
  }
}
