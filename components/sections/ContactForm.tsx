"use client";

import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useId, useState, type FormEvent } from "react";
import { buttonClasses } from "@/components/ui/ButtonLink";
import {
  contactSchema,
  getFieldErrors,
  type ContactField,
  type ContactFieldErrors,
} from "@/lib/contact-schema";
import { cn } from "@/lib/utils";

type Status =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success"; message: string }
  | { kind: "error"; message: string };

const MAX_MESSAGE = 2000;

export function ContactForm() {
  const uid = useId();
  const [values, setValues] = useState({ name: "", email: "", message: "", company: "" });
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [touched, setTouched] = useState<Partial<Record<ContactField, boolean>>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  function validate(next = values) {
    const result = contactSchema.safeParse(next);
    return result.success ? {} : getFieldErrors(result.error);
  }

  function update(field: ContactField | "company", value: string) {
    setValues((prev) => {
      const next = { ...prev, [field]: value };
      if (field !== "company" && touched[field]) setErrors(validate(next));
      return next;
    });
    if (status.kind === "error" || status.kind === "success") setStatus({ kind: "idle" });
  }

  function blur(field: ContactField) {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors(validate());
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fieldErrors = validate();
    setTouched({ name: true, email: true, message: true });
    setErrors(fieldErrors);
    if (Object.keys(fieldErrors).length > 0) {
      const first = (["name", "email", "message"] as const).find((f) => fieldErrors[f]);
      if (first) document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }

    setStatus({ kind: "submitting" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await res.json().catch(() => ({}))) as { message?: string; errors?: ContactFieldErrors };

      if (!res.ok) {
        if (data.errors) setErrors(data.errors);
        setStatus({
          kind: "error",
          message: data.message ?? "No se pudo enviar el mensaje. Intentá nuevamente más tarde.",
        });
        return;
      }

      setStatus({ kind: "success", message: data.message ?? "¡Mensaje enviado! Te responderé a la brevedad." });
      setValues({ name: "", email: "", message: "", company: "" });
      setTouched({});
      setErrors({});
    } catch {
      setStatus({
        kind: "error",
        message: "Error de conexión. Revisá tu internet e intentá de nuevo.",
      });
    }
  }

  const submitting = status.kind === "submitting";

  return (
    <form noValidate onSubmit={onSubmit} className="glass hairline-top rounded-3xl p-6 sm:p-8" aria-describedby={`${uid}-status`}>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          id={`${uid}-name`}
          label="Nombre"
          error={touched.name ? errors.name : undefined}
          input={(props) => (
            <input
              {...props}
              type="text"
              name="name"
              autoComplete="name"
              placeholder="Tu nombre"
              value={values.name}
              onChange={(e) => update("name", e.target.value)}
              onBlur={() => blur("name")}
            />
          )}
        />
        <Field
          id={`${uid}-email`}
          label="Email"
          error={touched.email ? errors.email : undefined}
          input={(props) => (
            <input
              {...props}
              type="email"
              name="email"
              autoComplete="email"
              inputMode="email"
              placeholder="tu@email.com"
              value={values.email}
              onChange={(e) => update("email", e.target.value)}
              onBlur={() => blur("email")}
            />
          )}
        />
      </div>

      <div className="mt-5">
        <Field
          id={`${uid}-message`}
          label="Mensaje"
          hint={`${values.message.length}/${MAX_MESSAGE}`}
          error={touched.message ? errors.message : undefined}
          input={(props) => (
            <textarea
              {...props}
              name="message"
              rows={6}
              maxLength={MAX_MESSAGE}
              placeholder="Contame sobre tu proyecto, propuesta u oportunidad…"
              value={values.message}
              onChange={(e) => update("message", e.target.value)}
              onBlur={() => blur("message")}
              className={cn(props.className, "resize-y")}
            />
          )}
        />
      </div>

      {/* Honeypot anti-spam: invisible para personas */}
      <div aria-hidden className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={`${uid}-company`}>Empresa</label>
        <input
          id={`${uid}-company`}
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.company}
          onChange={(e) => update("company", e.target.value)}
        />
      </div>

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-fg-subtle">Todos los campos son obligatorios.</p>
        <button type="submit" disabled={submitting} className={buttonClasses("primary", "md", "w-full sm:w-auto")}>
          <span className="relative inline-flex items-center gap-2">
            {submitting ? (
              <>
                <Loader2 size={17} className="animate-spin" /> Enviando…
              </>
            ) : (
              <>
                Enviar mensaje <Send size={16} />
              </>
            )}
          </span>
        </button>
      </div>

      <div id={`${uid}-status`} aria-live="polite" role="status">
        <AnimatePresence mode="wait">
          {(status.kind === "success" || status.kind === "error") && (
            <motion.p
              key={status.kind}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className={cn(
                "mt-5 flex items-start gap-2.5 rounded-2xl border px-4 py-3 text-sm",
                status.kind === "success"
                  ? "border-success/30 bg-success/10 text-success"
                  : "border-danger/30 bg-danger/10 text-danger",
              )}
            >
              {status.kind === "success" ? (
                <CheckCircle2 size={18} className="mt-px shrink-0" />
              ) : (
                <AlertCircle size={18} className="mt-px shrink-0" />
              )}
              {status.message}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}

type InputProps = {
  id: string;
  className: string;
  "aria-invalid": boolean;
  "aria-describedby"?: string;
  required: true;
};

function Field({
  id,
  label,
  error,
  hint,
  input,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  input: (props: InputProps) => React.ReactNode;
}) {
  const errorId = `${id}-error`;
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between">
        <label htmlFor={id} className="text-sm font-medium text-fg">
          {label}
        </label>
        {hint && <span className="font-mono text-[0.7rem] text-fg-subtle">{hint}</span>}
      </div>
      {input({
        id,
        required: true,
        "aria-invalid": Boolean(error),
        "aria-describedby": error ? errorId : undefined,
        className: cn(
          "w-full rounded-xl border bg-ink/60 px-4 py-3 text-[0.95rem] text-fg placeholder:text-fg-subtle/70 outline-none transition-[border-color,box-shadow] duration-300",
          "focus:border-electric/70 focus:shadow-[0_0_0_4px_rgb(79_124_255/0.15)]",
          error ? "border-danger/60" : "border-line hover:border-line-strong",
        ),
      })}
      <AnimatePresence>
        {error && (
          <motion.p
            id={errorId}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-1.5 text-xs text-danger"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
