import { Component, inject, input, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { applyErrors } from '../../core/api-error';
import { Session } from '../../core/session';
import { TextField } from '../../shared/text-field';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterLink, TextField],
  host: { class: 'block space-y-6' },
  template: `
    <h1 class="text-2xl font-semibold">Creá tu cuenta</h1>
    <form novalidate class="space-y-4" [formGroup]="form" (ngSubmit)="submit()">
      <app-text-field
        label="Nombre"
        autocomplete="name"
        invalidMessage="El nombre tiene que tener entre 2 y 50 caracteres."
        [control]="form.controls.username"
      />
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
        autocomplete="new-password"
        invalidMessage="La contraseña tiene que tener entre 8 y 72 caracteres."
        [control]="form.controls.password"
      />
      @if (error(); as message) {
        <p role="alert" class="text-sm text-destructive">{{ message }}</p>
      }
      <button class="btn w-full" [disabled]="pending()">
        {{ pending() ? 'Creando…' : 'Crear cuenta' }}
      </button>
    </form>
    <p class="text-sm text-muted-foreground">
      ¿Ya tenés cuenta?
      <a routerLink="/login" queryParamsHandling="preserve" class="link">Iniciá sesión</a>
    </p>
  `,
})
export class Register {
  private readonly session = inject(Session);
  private readonly router = inject(Router);

  readonly from = input<string>();

  protected readonly pending = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly form = inject(NonNullableFormBuilder).group({
    username: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(72)]],
  });

  protected async submit() {
    this.form.markAllAsTouched();
    if (this.form.invalid || this.pending()) return;

    this.pending.set(true);
    this.error.set(null);
    try {
      await this.session.register(this.form.getRawValue());
      await this.router.navigateByUrl(this.from() ?? '/');
    } catch (error) {
      this.error.set(applyErrors(error, this.form));
    } finally {
      this.pending.set(false);
    }
  }
}
