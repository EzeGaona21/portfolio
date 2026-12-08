import { z } from "zod";

/** Esquema compartido entre el formulario (cliente) y la API (servidor). */
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Ingresá tu nombre (mínimo 2 caracteres).")
    .max(80, "El nombre es demasiado largo."),
  email: z
    .string()
    .trim()
    .min(1, "Ingresá tu email.")
    .pipe(z.email("Ingresá un email válido.")),
  message: z
    .string()
    .trim()
    .min(10, "Contame un poco más (mínimo 10 caracteres).")
    .max(2000, "El mensaje no puede superar los 2000 caracteres."),
  /** Honeypot anti-spam: debe quedar vacío. */
  company: z.string().max(0).optional().or(z.literal("")),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactField = "name" | "email" | "message";
export type ContactFieldErrors = Partial<Record<ContactField, string>>;

export function getFieldErrors(error: z.ZodError): ContactFieldErrors {
  const out: ContactFieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if ((key === "name" || key === "email" || key === "message") && !out[key]) {
      out[key] = issue.message;
    }
  }
  return out;
}
