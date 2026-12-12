"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import Button from "./Button";

// The site is a static export with no server to receive messages, so the
// form prepares an e-mail in the visitor's own mail app instead of
// pretending to have recorded the message.
const RECIPIENT = "info@dzf.gouv.ht";
const ERROR_TITLE_PREFIX = "Erreur : ";

type Field = "name" | "email" | "subject" | "message";
type Values = Record<Field, string>;
type Errors = Partial<Record<Field, string>>;

const FIELDS: Field[] = ["name", "email", "subject", "message"];
const EMPTY: Values = { name: "", email: "", subject: "", message: "" };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// GOV.UK error wording: say what to do, in plain words, matching the label.
function validate(values: Values): Errors {
  const errors: Errors = {};
  if (!values.name.trim()) errors.name = "Saisissez votre nom complet";
  if (!values.email.trim()) {
    errors.email = "Saisissez votre adresse e-mail";
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Saisissez une adresse e-mail au bon format, par exemple nom@exemple.com";
  }
  if (!values.subject.trim()) errors.subject = "Saisissez l’objet de votre demande";
  if (!values.message.trim()) errors.message = "Saisissez votre message";
  return errors;
}

function buildMailto(values: Values) {
  const body = [
    values.message.trim(),
    "",
    "—",
    `Nom : ${values.name.trim()}`,
    `Adresse e-mail : ${values.email.trim()}`,
  ].join("\n");
  return `mailto:${RECIPIENT}?subject=${encodeURIComponent(values.subject.trim())}&body=${encodeURIComponent(body)}`;
}

const INPUT_CLASSES = "mt-2 block w-full border-2 bg-white px-3 py-2 text-lg text-ink";

export default function ContactForm() {
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [mailto, setMailto] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);
  const summaryRef = useRef<HTMLDivElement>(null);
  const confirmationRef = useRef<HTMLHeadingElement>(null);

  const errorFields = FIELDS.filter((field) => errors[field]);
  const hasErrors = errorFields.length > 0;

  // Move focus to the error summary after each failed attempt.
  useEffect(() => {
    if (attempt > 0 && hasErrors) summaryRef.current?.focus();
  }, [attempt, hasErrors]);

  // Prefix the page title so screen reader users hear about errors first.
  useEffect(() => {
    const base = document.title.startsWith(ERROR_TITLE_PREFIX)
      ? document.title.slice(ERROR_TITLE_PREFIX.length)
      : document.title;
    document.title = hasErrors ? ERROR_TITLE_PREFIX + base : base;
  }, [hasErrors]);

  useEffect(() => {
    if (mailto) confirmationRef.current?.focus();
  }, [mailto]);

  function update(field: Field, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    setAttempt((count) => count + 1);
    if (Object.keys(found).length > 0) return;

    const href = buildMailto(values);
    setMailto(href);
    window.location.href = href;
  }

  if (mailto) {
    return (
      <div className="border-l-4 border-success bg-panel p-6">
        <h3 ref={confirmationRef} tabIndex={-1} className="text-xl font-bold text-ink">
          Votre e-mail est prêt dans votre messagerie
        </h3>
        <p className="mt-3">
          Votre demande a été recopiée dans un nouvel e-mail adressé à {RECIPIENT}. Vérifiez-le,
          puis envoyez-le depuis votre messagerie&nbsp;: il ne nous parvient qu’à ce moment-là.
        </p>
        <p className="mt-3">
          Votre messagerie ne s’est pas ouverte&nbsp;? <a href={mailto}>Ouvrir l’e-mail préparé</a>,
          ou écrivez directement à <a href={`mailto:${RECIPIENT}`}>{RECIPIENT}</a>.
        </p>
        <div className="mt-6">
          <Button variant="secondary" onClick={() => setMailto(null)}>
            Modifier ma demande
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {hasErrors && (
        <div ref={summaryRef} tabIndex={-1} className="border-4 border-error p-5">
          <div role="alert">
            <h3 className="text-xl font-bold text-ink">Il y a un problème</h3>
            <ul className="mt-3 space-y-2">
              {errorFields.map((field) => (
                <li key={field}>
                  <a
                    href={`#${field}`}
                    className="font-bold text-error hover:text-error"
                    onClick={(event) => {
                      event.preventDefault();
                      const input = document.getElementById(field);
                      input?.focus();
                      input?.scrollIntoView({ block: "center" });
                    }}
                  >
                    {errors[field]}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <p className="text-base text-muted">Tous les champs sont obligatoires.</p>

      <div className="grid gap-6 sm:grid-cols-2">
        <FormField id="name" label="Nom complet" error={errors.name}>
          {(describedBy) => (
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              value={values.name}
              onChange={(event) => update("name", event.target.value)}
              aria-describedby={describedBy}
              aria-invalid={errors.name ? true : undefined}
              className={`${INPUT_CLASSES} ${errors.name ? "border-error" : "border-ink"}`}
            />
          )}
        </FormField>
        <FormField id="email" label="Adresse e-mail" error={errors.email}>
          {(describedBy) => (
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              spellCheck={false}
              value={values.email}
              onChange={(event) => update("email", event.target.value)}
              aria-describedby={describedBy}
              aria-invalid={errors.email ? true : undefined}
              className={`${INPUT_CLASSES} ${errors.email ? "border-error" : "border-ink"}`}
            />
          )}
        </FormField>
      </div>

      <FormField id="subject" label="Objet de la demande" error={errors.subject}>
        {(describedBy) => (
          <input
            id="subject"
            name="subject"
            type="text"
            value={values.subject}
            onChange={(event) => update("subject", event.target.value)}
            aria-describedby={describedBy}
            aria-invalid={errors.subject ? true : undefined}
            className={`${INPUT_CLASSES} ${errors.subject ? "border-error" : "border-ink"}`}
          />
        )}
      </FormField>

      <FormField
        id="message"
        label="Message"
        hint="Précisez votre projet ou votre question, et un numéro de téléphone si vous souhaitez être rappelé"
        error={errors.message}
      >
        {(describedBy) => (
          <textarea
            id="message"
            name="message"
            rows={6}
            value={values.message}
            onChange={(event) => update("message", event.target.value)}
            aria-describedby={describedBy}
            aria-invalid={errors.message ? true : undefined}
            className={`${INPUT_CLASSES} ${errors.message ? "border-error" : "border-ink"}`}
          />
        )}
      </FormField>

      <div>
        <p id="envoi-info" className="text-base text-muted">
          En cliquant sur le bouton, votre messagerie s’ouvre avec votre demande déjà rédigée.
          Il vous restera à l’envoyer.
        </p>
        <Button type="submit" aria-describedby="envoi-info" className="mt-4">
          Envoyer par e-mail
        </Button>
      </div>
    </form>
  );
}

function FormField({
  id,
  label,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  children: (describedBy: string | undefined) => ReactNode;
}) {
  const hintId = hint ? `${id}-indication` : undefined;
  const errorId = error ? `${id}-erreur` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    // GOV.UK error state: a red bar alongside the whole question.
    <div className={error ? "border-l-4 border-error pl-4" : undefined}>
      <label htmlFor={id} className="block text-lg font-bold text-ink">
        {label}
      </label>
      {hint && (
        <p id={hintId} className="mt-1 text-base text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="mt-1 text-base font-bold text-error">
          <span className="sr-only">Erreur&nbsp;: </span>
          {error}
        </p>
      )}
      {children(describedBy)}
    </div>
  );
}
