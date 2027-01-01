"use client";

import { useActionState, useEffect, useRef } from "react";
import { sendMessage } from "@/app/(site)/contact/send-message";
import type { ContactFields, ContactState } from "@/lib/contact-form";
import { track } from "@/lib/track";
import { cn } from "@/lib/utils";

const START: ContactState = { status: "idle" };

export function ContactForm() {
  const [state, action, isSending] = useActionState(sendMessage, START);
  const openedAt = useRef(0);
  const seconds = useRef<HTMLInputElement>(null);
  const notice = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    openedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (state.status === "idle") return;
    notice.current?.focus();
    if (state.status === "sent") track("contact_form_sent");
  }, [state]);

  if (state.status === "sent") {
    return (
      <p ref={notice} tabIndex={-1} role="status" className="border-l border-gold pl-5 text-lead outline-none">
        Thank you. Your message is on its way, and we will get back to you as soon as we can.
      </p>
    );
  }

  return (
    <form
      action={action}
      noValidate
      onSubmit={() => {
        if (seconds.current) seconds.current.value = String((Date.now() - openedAt.current) / 1000);
      }}
      className="grid gap-6"
    >
      {state.message && (
        <p ref={notice} tabIndex={-1} role="alert" className="border-l border-bronze pl-5 font-medium outline-none">{state.message}</p>
      )}
      <Field name="name" label="Your name" autoComplete="name" state={state} required />
      <div className="grid gap-6 sm:grid-cols-2">
        <Field name="phone" label="Phone or WhatsApp" type="tel" autoComplete="tel" state={state} required />
        <Field name="email" label="Email (optional)" type="email" autoComplete="email" state={state} />
      </div>
      <Field name="message" label="How can we help?" state={state} required multiline />

      {/* People never see this field. Programs that fill in every field give themselves away. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 overflow-hidden">
        <label htmlFor="contact-website">Leave this empty</label>
        <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <input ref={seconds} type="hidden" name="seconds" />

      <button type="submit" disabled={isSending} className="min-h-14 justify-self-start bg-gold px-9 text-[1.0625rem] font-medium text-black transition-colors hover:bg-gold-soft disabled:opacity-60">
        {isSending ? "Sending" : "Send message"}
      </button>
    </form>
  );
}

function Field({
  name,
  label,
  state,
  multiline,
  ...props
}: {
  name: keyof ContactFields;
  label: string;
  state: ContactState;
  multiline?: boolean;
  type?: string;
  autoComplete?: string;
  required?: boolean;
}) {
  const id = `contact-${name}`;
  const error = state.errors?.[name];
  const shared = {
    id,
    name,
    defaultValue: state.values?.[name],
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${id}-error` : undefined,
    className: cn("mt-2 block w-full border bg-ivory px-4 text-lg", error ? "border-ink" : "border-bronze/60", multiline ? "py-3" : "h-14"),
    ...props,
  };
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      {multiline ? <textarea rows={5} {...shared} /> : <input {...shared} />}
      {error && <p id={`${id}-error`} className="mt-1.5 font-medium">{error}</p>}
    </div>
  );
}
