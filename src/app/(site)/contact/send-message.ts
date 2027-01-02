"use server";

import { headers } from "next/headers";
import { Resend } from "resend";
import { contactSchema, isTooMany, looksLikeSpam, type ContactFields, type ContactState } from "@/lib/contact-form";
import { getSettings } from "@/lib/data";

const FAILED = "We could not send your message. Please try again, or write to us on WhatsApp.";

/** Checks the contact form and emails it to the spa. Nothing is stored. */
export async function sendMessage(_previous: ContactState, form: FormData): Promise<ContactState> {
  const text = (name: string) => String(form.get(name) ?? "");
  const values = { name: text("name"), phone: text("phone"), email: text("email").trim(), message: text("message") };

  const parsed = contactSchema.safeParse(values);
  if (!parsed.success) {
    const errors: ContactState["errors"] = {};
    for (const issue of parsed.error.issues) errors[issue.path[0] as keyof ContactFields] ??= issue.message;
    return { status: "error", message: "Please check the fields below.", errors, values };
  }
  if (looksLikeSpam({ trap: text("website"), seconds: Number(form.get("seconds") || NaN), message: values.message })) {
    return { status: "error", message: FAILED, values };
  }
  const visitor = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  if (isTooMany(visitor)) {
    return { status: "error", message: "You have sent several messages already. Please write to us on WhatsApp instead.", values };
  }

  const { RESEND_API_KEY: key, CONTACT_FROM_EMAIL: from } = process.env;
  if (!key || !from) return { status: "error", message: FAILED, values };

  const { name, phone, email, message } = parsed.data;
  const settings = await getSettings();
  try {
    const { error } = await new Resend(key).emails.send({
      from: `${settings.legalName} website <${from}>`,
      to: settings.email,
      replyTo: email || undefined,
      subject: `Website message from ${name.replace(/[\r\n]+/g, " ")}`,
      text: [`Name: ${name}`, `Phone: ${phone}`, `Email: ${email || "not given"}`, "", message].join("\n"),
    });
    if (error) throw new Error(error.message);
  } catch (error) {
    console.error("Contact form email failed:", error instanceof Error ? error.message : error);
    return { status: "error", message: FAILED, values };
  }
  return { status: "sent" };
}
