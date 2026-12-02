import { z } from 'zod';

export const CATEGORIAS = ['Playa', 'Montaña', 'Cultura', 'Naturaleza', 'Ciudad'];

export const texto = (label, min, max) =>
  z
    .string({
      required_error: `${label} es obligatorio`,
      invalid_type_error: `${label} no es válido`,
    })
    .trim()
    .min(min, min <= 1 ? `${label} es obligatorio` : `${label}: mínimo ${min} caracteres`)
    .max(max, `${label}: máximo ${max} caracteres`);

export const correoSchema = z
  .string({ required_error: 'El correo es obligatorio', invalid_type_error: 'Correo no válido' })
  .trim()
  .toLowerCase()
  .email('Correo no válido')
  .max(100, 'Máximo 100 caracteres');

export const passwordNueva = z
  .string({ required_error: 'La contraseña es obligatoria', invalid_type_error: 'Contraseña no válida' })
  .min(8, 'Mínimo 8 caracteres')
  .max(72, 'Máximo 72 caracteres')
  .regex(/[A-Za-z]/, 'Incluye al menos una letra')
  .regex(/\d/, 'Incluye al menos un número');

export const rolEnum = z.enum(['Admin', 'Cliente'], {
  errorMap: () => ({ message: 'Rol no válido' }),
});

export const idParams = z.object({
  id: z.coerce
    .number({ invalid_type_error: 'Id no válido' })
    .int('Id no válido')
    .positive('Id no válido'),
});
