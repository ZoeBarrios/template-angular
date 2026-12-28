import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';
import { sessionInterceptor } from './core/session.interceptor';

const account = { id: '1', email: 'ana@example.com', username: 'Ana' };

describe('Sesión y tareas', () => {
  let http: HttpTestingController;
  let harness: RouterTestingHarness;
  const page = () => harness.fixture.nativeElement as HTMLElement;

  const expectRequest = (url: string) => vi.waitFor(() => http.expectOne(url));

  function type(selector: string, value: string) {
    const input = page().querySelector<HTMLInputElement>(selector)!;
    input.value = value;
    input.dispatchEvent(new Event('input'));
  }

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes, withComponentInputBinding()),
        provideHttpClient(withInterceptors([sessionInterceptor])),
        provideHttpClientTesting(),
      ],
    });
    http = TestBed.inject(HttpTestingController);
    harness = await RouterTestingHarness.create();
  });

  afterEach(() => http.verify());

  async function openLogin() {
    const navigation = harness.navigateByUrl('/');
    (await expectRequest('/api/auth/check-status')).flush(null, {
      status: 401,
      statusText: 'Unauthorized',
    });
    await navigation;
  }

  it('sin sesión va al login y valida antes de llamar a la API', async () => {
    await openLogin();
    expect(TestBed.inject(Router).url).toBe('/login');

    page().querySelector('button')!.click();
    await harness.fixture.whenStable();

    expect(page().textContent).toContain('Ingresá un email válido.');
    expect(page().querySelector('input')!.getAttribute('aria-invalid')).toBe('true');
  });

  it('muestra el error de la API y, al entrar, lista las tareas', async () => {
    await openLogin();
    type('input[type=email]', account.email);
    type('input[type=password]', 'clave-segura');

    page().querySelector('button')!.click();
    (await expectRequest('/api/auth/login')).flush(
      { message: 'Email o contraseña incorrectos.' },
      { status: 401, statusText: 'Unauthorized' },
    );
    await vi.waitFor(() =>
      expect(page().querySelector('[role=alert]')?.textContent).toContain('incorrectos'),
    );

    page().querySelector('button')!.click();
    (await expectRequest('/api/auth/login')).flush({ user: account });
    (await expectRequest('/api/tasks')).flush([{ id: 't1', title: 'Probar', done: false }]);

    await vi.waitFor(() => expect(page().querySelector('li')?.textContent).toContain('Probar'));
    expect(page().textContent).toContain('Hola, Ana');
  });
});
