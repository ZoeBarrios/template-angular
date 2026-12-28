import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-auth-layout',
  imports: [RouterOutlet],
  template: `
    <main class="grid min-h-dvh place-items-center p-4">
      <div class="w-full max-w-sm rounded-2xl border bg-card p-6 sm:p-8">
        <router-outlet />
      </div>
    </main>
  `,
})
export class AuthLayout {}
