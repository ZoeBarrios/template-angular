import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';

export interface User {
  id: string;
  email: string;
  username: string;
}

/** La sesión es una cookie httpOnly: el navegador la manda sola y acá solo se guarda la cuenta. */
@Injectable({ providedIn: 'root' })
export class Session {
  private readonly http = inject(HttpClient);
  private readonly account = signal<User | null | undefined>(undefined);

  /** `undefined` hasta la primera consulta; `null` si no hay sesión. */
  readonly user = this.account.asReadonly();

  /** Consulta la cuenta la primera vez y después usa la que ya tiene. */
  async load(): Promise<User | null> {
    const current = this.account();
    if (current !== undefined) return current;
    try {
      const { user } = await firstValueFrom(
        this.http.get<{ user: User }>('/api/auth/check-status'),
      );
      this.account.set(user);
      return user;
    } catch (error) {
      if (!(error instanceof HttpErrorResponse && error.status === 401)) throw error;
      this.account.set(null);
      return null;
    }
  }

  login(values: { email: string; password: string }) {
    return this.start('/api/auth/login', values);
  }

  register(values: { username: string; email: string; password: string }) {
    return this.start('/api/auth/register', values);
  }

  async logout() {
    await firstValueFrom(this.http.post('/api/auth/logout', null));
    this.clear();
  }

  clear() {
    this.account.set(null);
  }

  private async start(url: string, values: object) {
    const { user } = await firstValueFrom(this.http.post<{ user: User }>(url, values));
    this.account.set(user);
  }
}
