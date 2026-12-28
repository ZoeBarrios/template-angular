import { Component, computed, input } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { switchMap } from 'rxjs';

let nextId = 0;

/** Campo con etiqueta y mensaje de error, conectados para lectores de pantalla. */
@Component({
  selector: 'app-text-field',
  imports: [ReactiveFormsModule],
  host: { class: 'block space-y-1.5' },
  template: `
    <label [for]="id" class="text-sm font-medium">{{ label() }}</label>
    <input
      class="input"
      [id]="id"
      [type]="type()"
      [autocomplete]="autocomplete()"
      [formControl]="control()"
      [attr.aria-invalid]="!!error()"
      [attr.aria-describedby]="error() ? id + '-error' : null"
    />
    @if (error(); as message) {
      <p [id]="id + '-error'" class="text-sm text-destructive">{{ message }}</p>
    }
  `,
})
export class TextField {
  readonly control = input.required<FormControl<string>>();
  readonly label = input.required<string>();
  /** Mensaje para las validaciones del navegador. Los errores de la API traen el suyo. */
  readonly invalidMessage = input('Revisá este campo.');
  readonly type = input('text');
  readonly autocomplete = input('off');

  protected readonly id = `field-${nextId++}`;

  private readonly changes = toSignal(
    toObservable(this.control).pipe(switchMap((control) => control.events)),
  );

  protected readonly error = computed(() => {
    this.changes();
    const control = this.control();
    if (!control.touched || !control.errors) return null;
    return (control.errors['server'] as string | undefined) ?? this.invalidMessage();
  });
}
