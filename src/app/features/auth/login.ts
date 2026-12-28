import { Component, inject, input, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { applyErrors } from '../../core/api-error';
import { Session } from '../../core/session';
import { TextField } from '../../shared/text-field';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink, TextField],
  host: { class: 'block space-y-6' },
  template: `
    <h1 class="text-2xl font-semibold">Iniciá sesión</h1>
    <form novalidate class="space-y-4" [formGroup]="form" (ngSubmit)="submit()">
      <app-text-field
        label="Email"
        type="email"
        autocomplete="email"
        invalidMessage="Ingresá un email válido."
        [control]="form.controls.email"
      />
      <app-text-field
        label="Contraseña"
        type="password"
        autocomplete="current-password"
        invalidMessage="Ingresá tu contraseña."
        [control]="form.controls.password"
      />
      @if (error(); as message) {
        <p role="alert" class="text-sm text-destructive">{{ message }}</p>
      }
      <button class="btn w-full" [disabled]="pending()">
        {{ pending() ? 'Entrando…' : 'Entrar' }}
      </button>
    </form>
    <p class="text-sm text-muted-foreground">
      ¿No tenés cuenta?
      <a routerLink="/registro" queryParamsHandling="preserve" class="link">Registrate</a>
    </p>
  `,
})
export class Login {
  private readonly session = inject(Session);
  private readonly router = inject(Router);

  /** Página pedida antes de entrar (`?from=`). */
  readonly from = input<string>();

  protected readonly pending = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly form = inject(NonNullableFormBuilder).group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
  });

  protected async submit() {
    this.form.markAllAsTouched();
    if (this.form.invalid || this.pending()) return;

    this.pending.set(true);
    this.error.set(null);
    try {
      await this.session.login(this.form.getRawValue());
      await this.router.navigateByUrl(this.from() ?? '/');
    } catch (error) {
      this.error.set(applyErrors(error, this.form));
    } finally {
      this.pending.set(false);
    }
  }
}
