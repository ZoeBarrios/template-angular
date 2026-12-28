import { Component, inject, signal } from '@angular/core';
import { firstValueFrom, Observable } from 'rxjs';
import { errorMessage } from '../../core/api-error';
import { Task, TasksService } from './tasks.service';

@Component({
  selector: 'app-tasks',
  host: { class: 'block space-y-6' },
  template: `
    <h1 class="text-2xl font-semibold">Tareas</h1>

    <form class="flex gap-2" (submit)="$event.preventDefault(); add(title)">
      <input
        #title
        class="input"
        aria-label="Nueva tarea"
        placeholder="¿Qué hay que hacer?"
        maxlength="200"
      />
      <button class="btn" [disabled]="saving()">Agregar</button>
    </form>

    @if (error(); as message) {
      <p role="alert" class="text-sm text-destructive">{{ message }}</p>
    }

    @if (tasks(); as list) {
      @if (list.length > 0) {
        <ul class="divide-y rounded-xl border bg-card">
          @for (task of list; track task.id) {
            <li class="flex items-center gap-2 py-1 pr-1 pl-4">
              <label class="flex min-w-0 flex-1 items-center gap-3 py-2">
                <input
                  type="checkbox"
                  class="size-4.5 shrink-0 accent-primary"
                  [checked]="task.done"
                  [disabled]="saving()"
                  (change)="toggle(task)"
                />
                <span
                  class="min-w-0 break-words"
                  [class]="task.done ? 'text-muted-foreground line-through' : ''"
                  >{{ task.title }}</span
                >
              </label>
              <button
                type="button"
                class="btn-ghost"
                [attr.aria-label]="'Borrar ' + task.title"
                [disabled]="saving()"
                (click)="remove(task)"
              >
                Borrar
              </button>
            </li>
          }
        </ul>
      } @else {
        <p class="text-muted-foreground">Todavía no hay tareas.</p>
      }
    } @else if (!error()) {
      <p class="text-muted-foreground">Cargando…</p>
    }
  `,
})
export class Tasks {
  private readonly service = inject(TasksService);

  protected readonly tasks = signal<Task[] | undefined>(undefined);
  protected readonly saving = signal(false);
  protected readonly error = signal<string | null>(null);

  constructor() {
    void this.run();
  }

  protected async add(input: HTMLInputElement) {
    const title = input.value.trim();
    if (title && (await this.run(this.service.create(title)))) input.value = '';
  }

  protected toggle(task: Task) {
    return this.run(this.service.toggle(task));
  }

  protected remove(task: Task) {
    return this.run(this.service.remove(task.id));
  }

  /** Hace el cambio, si hay uno, y vuelve a pedir la lista. Devuelve si salió bien. */
  private async run(change?: Observable<unknown>): Promise<boolean> {
    if (this.saving()) return false;
    this.saving.set(true);
    this.error.set(null);
    try {
      if (change) await firstValueFrom(change);
      this.tasks.set(await firstValueFrom(this.service.findAll()));
      return true;
    } catch (error) {
      this.error.set(errorMessage(error));
      return false;
    } finally {
      this.saving.set(false);
    }
  }
}
