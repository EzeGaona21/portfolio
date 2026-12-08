import { Resend } from "resend";
import { contactSchema, getFieldErrors } from "@/lib/contact-schema";

/**
 * POST /api/contact
 * Envía el mensaje del formulario por email usando Resend.
 *
 * Variables de entorno (ver .env.example):
 *  - RESEND_API_KEY     (obligatoria) API key de https://resend.com
 *  - CONTACT_TO_EMAIL   (obligatoria) casilla donde recibís los mensajes
 *  - CONTACT_FROM_EMAIL (opcional)    remitente verificado en Resend.
 *                                     Por defecto: "Portfolio <onboarding@resend.dev>"
 *
 * Si faltan variables responde 503: nunca simula un envío exitoso.
 */

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
// Límite best-effort en memoria (por instancia serverless).
const hits = new Map<string, number[]>();

function rateLimited(ip: string, now: number) {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_REQUESTS;
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function json(body: Record<string, unknown>, status: number) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";

  if (!apiKey || !to) {
    return json(
      {
        message:
          "El formulario todavía no está configurado para enviar emails. Mientras tanto, podés contactarme por LinkedIn.",
      },
      503,
    );
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip, Date.now())) {
    return json({ message: "Enviaste demasiados mensajes seguidos. Probá de nuevo en unos minutos." }, 429);
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return json({ message: "Solicitud inválida." }, 400);
  }

  const parsed = contactSchema.safeParse(payload);
  if (!parsed.success) {
    return json({ message: "Revisá los campos marcados.", errors: getFieldErrors(parsed.error) }, 422);
  }

  const { name, email, message, company } = parsed.data;
  if (company) {
    // Honeypot completado → bot.
    return json({ message: "Solicitud inválida." }, 400);
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from,
    to,
    replyTo: email,
    subject: `Nuevo mensaje del portfolio — ${name}`,
    text: `Nombre: ${name}\nEmail: ${email}\n\n${message}`,
    html: `
      <div style="font-family:system-ui,sans-serif;line-height:1.6;color:#111">
        <h2 style="margin:0 0 12px">Nuevo mensaje desde el portfolio</h2>
        <p style="margin:0"><strong>Nombre:</strong> ${escapeHtml(name)}</p>
        <p style="margin:0 0 16px"><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p style="white-space:pre-wrap;margin:0">${escapeHtml(message)}</p>
      </div>`,
  });

  if (error) {
    console.error("[contact] Resend error:", error.name, error.message);
    return json({ message: "No se pudo enviar el mensaje. Intentá nuevamente más tarde." }, 502);
  }

  return json({ message: "¡Gracias por escribir! Recibí tu mensaje y te responderé a la brevedad." }, 200);
}
