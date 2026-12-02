import { config } from '../config.js';

const escapeHtml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/**
 * Envía el correo de recuperación usando la API de Resend (sin dependencias extra).
 * Devuelve true si se envió, false si no hay proveedor configurado o falló.
 */
export async function sendResetEmail(to, nombre, link) {
  if (!config.resendApiKey) return false;

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${config.resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: config.emailFrom,
        to: [to],
        subject: 'Restablece tu contraseña · Lugares Hermosos',
        html: `
          <div style="font-family:Arial,sans-serif;max-width:480px;margin:auto;color:#14211F">
            <h2 style="color:#0F766E">Hola, ${escapeHtml(nombre)}</h2>
            <p>Recibimos una solicitud para restablecer tu contraseña. El enlace vence en 1 hora.</p>
            <p><a href="${escapeHtml(link)}"
                  style="background:#0F766E;color:#fff;padding:12px 22px;border-radius:999px;text-decoration:none;display:inline-block">
              Crear nueva contraseña</a></p>
            <p style="font-size:13px;color:#4B5B58">Si no fuiste tú, ignora este mensaje.</p>
          </div>`,
      }),
    });
    if (!res.ok) {
      console.error('Resend respondió', res.status, await res.text());
      return false;
    }
    return true;
  } catch (err) {
    console.error('No se pudo enviar el correo:', err.message);
    return false;
  }
}
