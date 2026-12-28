import { Component, input } from '@angular/core';

/** Pantalla completa para errores. El título viene de `data` en la ruta. */
@Component({
  selector: 'app-message-page',
  template: `
    <main class="grid min-h-dvh place-content-center justify-items-center gap-3 p-6 text-center">
      <h1 class="text-xl font-semibold">{{ title() }}</h1>
      <!-- Recarga la app a propósito: vuelve a consultar la sesión. -->
      <a href="/" class="link">Volver al inicio</a>
    </main>
  `,
})
export class MessagePage {
  readonly title = input.required<string>();
}
