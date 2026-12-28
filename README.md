# 🅰️ Template Angular

La base que uso para empezar una aplicación web con Angular: login, rutas protegidas, conexión con la API, tema claro y oscuro, y tests ya configurados.

Funciona directo con [template-nest](https://github.com/ZoeBarrios/template-nest).

## Stack

Angular 22 · TypeScript · Signals · Formularios reactivos · Tailwind CSS 4 · Vitest

## Cómo usarlo

Necesitás Node.js 24 y la API de [template-nest](https://github.com/ZoeBarrios/template-nest) en marcha. Tocá **Use this template** en GitHub o clonalo:

```bash
git clone https://github.com/ZoeBarrios/template-angular.git mi-app
cd mi-app
npm install
npm start
```

La app queda en `http://localhost:4200`. En desarrollo, `/api` se reenvía a `http://localhost:3000`, así que no hace falta configurar nada más.

## Qué incluye

- **Login y registro**, con los errores de la API en cada campo.
- **Rutas protegidas:** sin sesión van al login y después vuelven a la página pedida.
- **Sesión en una cookie `httpOnly`:** el código de la app nunca toca el token.
- **Página de tareas** como ejemplo de listar, crear, modificar y borrar.
- **Páginas que se cargan a medida que se visitan.**

## Estructura

```
src/app/
  core/       sesión, protección de rutas, errores y tema
  features/   una carpeta por sección
  layouts/    estructura de las páginas
  shared/     componentes compartidos
```

Para cambiar la identidad visual alcanza con editar los colores de `src/styles.css`.

## Comandos

| Comando         | Qué hace           |
| --------------- | ------------------ |
| `npm start`     | Desarrollo         |
| `npm run build` | Compila en `dist/` |
| `npm test`      | Tests              |

## Al publicarlo

Serví la app y la API en el mismo dominio, con `/api` apuntando a la API.

## Licencia

[MIT](LICENSE)

---

Hecho por [Zoe Barrios](https://zoemb.site)
