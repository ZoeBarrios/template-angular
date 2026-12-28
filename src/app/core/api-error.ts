import { HttpErrorResponse } from '@angular/common/http';
import { FormGroup } from '@angular/forms';

interface FieldError {
  field: string;
  errors: string[];
}

const GENERIC_MESSAGE = 'Ocurrió un error inesperado. Intentá de nuevo en un rato.';
const NETWORK_MESSAGE = 'No se pudo conectar con el servidor. Revisá tu conexión.';

export function errorMessage(error: unknown): string {
  if (!(error instanceof HttpErrorResponse)) return GENERIC_MESSAGE;
  if (error.status === 0) return NETWORK_MESSAGE;
  const message: unknown = error.error?.message;
  return error.status < 500 && typeof message === 'string' ? message : GENERIC_MESSAGE;
}

/** Muestra los errores de la API en sus campos. Devuelve el mensaje general si no son de un campo. */
export function applyErrors(error: unknown, form: FormGroup): string | null {
  const details: FieldError[] =
    (error instanceof HttpErrorResponse && (error.error?.details as FieldError[])) || [];
  const known = details.filter(({ field }) => form.get(field));
  for (const { field, errors } of known) form.get(field)!.setErrors({ server: errors[0] });
  return known.length > 0 ? null : errorMessage(error);
}
