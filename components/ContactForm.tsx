"use client";
import type { Text } from "@/lib/shop";
import { Field, Notice, postForm, useCheckedForm } from "./Form";

export function ContactForm({ text }: { text: Text }) {
  const { errors, state, form } = useCheckedForm((v) => postForm("contact", v));
  return (
    <form {...form} className="panel grid gap-5 sm:grid-cols-2">
      <h2 className="text-3xl! sm:col-span-2">{text.form_heading}</h2>
      <Field name="name" label={text.name_label} errors={errors} autoComplete="name" />
      <Field name="email" type="email" label={text.email_label} errors={errors} autoComplete="email" />
      <Field name="subject" label={text.subject_label} errors={errors} className="sm:col-span-2" />
      <Field name="message" area label={text.message_label} errors={errors} className="sm:col-span-2" />
      <div className="grid justify-items-start gap-4 sm:col-span-2">
        {state === "done" && <Notice tone="good">{text.success_message}</Notice>}
        {state === "error" && <Notice tone="bad">{text.error_message}</Notice>}
        <button className="btn btn-berry" disabled={state === "sending"}>{state === "sending" ? text.sending_label : text.submit_label}</button>
      </div>
    </form>
  );
}
