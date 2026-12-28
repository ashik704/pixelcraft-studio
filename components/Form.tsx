"use client";
import { useId, useState, type FormEvent } from "react";
import { useShop } from "./ShopProvider";

type Values = Record<string, string>;
type Control = HTMLInputElement | HTMLTextAreaElement;

/** Checks the fields with the CMS messages, then sends; tracks the state of the form. */
export function useCheckedForm(send: (values: Values) => Promise<void> | void) {
  const { t } = useShop();
  const [errors, setErrors] = useState<Values>({});
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const controls = Array.from(form.elements).filter((el): el is Control => "name" in el && Boolean(el.name) && "validity" in el);
    const found: Values = {};
    for (const c of controls) {
      if (c.required && !c.value.trim()) found[c.name] = t("required_field_message");
      else if (!c.validity.valid) found[c.name] = c.type === "email" ? t("invalid_email_message") : t("required_field_message");
    }
    setErrors(found);
    const first = controls.find((c) => found[c.name]);
    if (first) return first.focus();
    setState("sending");
    try {
      await send(Object.fromEntries(Array.from(new FormData(form), ([k, v]) => [k, String(v).trim()])));
      form.reset();
      setState("done");
    } catch {
      setState("error");
    }
  }

  const onInput = (e: FormEvent<HTMLFormElement>) => {
    const { name } = e.target as Control;
    if (errors[name]) setErrors(({ [name]: _, ...rest }) => rest);
  };
  return { errors, state, form: { onSubmit, onInput, noValidate: true } };
}

export async function postForm(kind: string, data: unknown) {
  const res = await fetch("/api/forms", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ kind, data }) });
  if (!res.ok) throw new Error("Not sent");
  return res.json();
}

type FieldProps = {
  name: string; label: string; errors: Values; type?: string; optional?: boolean; area?: boolean;
  autoComplete?: string; defaultValue?: string; placeholder?: string; hideLabel?: boolean; className?: string;
};

export function Field({ name, label, errors, type = "text", optional, area, autoComplete, defaultValue, placeholder, hideLabel, className = "" }: FieldProps) {
  const id = useId();
  const error = errors[name];
  const props = {
    id, name, autoComplete, defaultValue, placeholder, required: !optional, className: "field",
    "aria-invalid": Boolean(error), "aria-describedby": error ? `${id}-error` : undefined,
  };
  return (
    <div className={className}>
      <label htmlFor={id} className={hideLabel ? "sr-only" : "mb-1.5 block font-bold"}>{label}</label>
      {area ? <textarea rows={5} {...props} /> : <input type={type} pattern={type === "email" ? "[^@\\s]+@[^@\\s]+\\.[^@\\s]+" : undefined} {...props} />}
      {error && <p id={`${id}-error`} className="mt-1.5 text-sm font-bold text-berry-deep">{error}</p>}
    </div>
  );
}

export function Notice({ tone, children }: { tone: "good" | "bad"; children: React.ReactNode }) {
  return <p role={tone === "bad" ? "alert" : "status"} className={`rounded-2xl px-4 py-3 font-bold text-ink ${tone === "bad" ? "bg-blush" : "bg-mint"}`}>{children}</p>;
}

export function Newsletter() {
  const { t } = useShop();
  const { errors, state, form } = useCheckedForm((v) => postForm("newsletter", v));
  return (
    <div className="grid gap-3">
      <form {...form} className="flex flex-col gap-3 sm:flex-row sm:items-start">
        <Field name="email" type="email" label={t("newsletter_placeholder")} placeholder={t("newsletter_placeholder")} hideLabel errors={errors} autoComplete="email" className="flex-1" />
        <button className="btn btn-berry" disabled={state === "sending"}>{t("newsletter_button")}</button>
      </form>
      {state === "done" && <Notice tone="good">{t("newsletter_success")}</Notice>}
      {state === "error" && <Notice tone="bad">{t("error_message")}</Notice>}
    </div>
  );
}
