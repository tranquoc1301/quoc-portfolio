"use server";

import { headers } from "next/headers";
import nodemailer from "nodemailer";
import { profile } from "@/content/site";

export type ContactValues = { name: string; email: string; message: string };
export type ContactState = {
  status: "idle" | "sent" | "invalid" | "limited" | "failed";
  // Sent back so the fields keep their text when sending does not succeed.
  values: ContactValues;
};

const empty: ContactValues = { name: "", email: "", message: "" };

// store (e.g. Redis) if spam gets through on serverless hosting.
const windowMs = 10 * 60 * 1000;
const maxPerVisitor = 3;
const maxTotal = 20;
let sent: { ip: string; at: number }[] = [];

export async function sendMessage(
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const field = (key: string) =>
    String(formData.get(key) ?? "")
      .replace(/\r\n/g, "\n")
      .trim();
  const values = {
    name: field("name"),
    email: field("email"),
    message: field("message"),
  };

  if (field("website")) return { status: "sent", values: empty };

  if (
    !values.name ||
    values.name.length > 100 ||
    values.email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email) ||
    !values.message ||
    values.message.length > 2000
  ) {
    return { status: "invalid", values };
  }

  const ip =
    (await headers()).get("x-forwarded-for")?.split(",")[0].trim() ?? "";
  const now = Date.now();
  sent = sent.filter((entry) => now - entry.at < windowMs);
  if (
    sent.length >= maxTotal ||
    sent.filter((entry) => entry.ip === ip).length >= maxPerVisitor
  ) {
    return { status: "limited", values };
  }
  sent.push({ ip, at: now });

  const { GMAIL_USER: user, GMAIL_APP_PASSWORD: pass } = process.env;
  if (!user || !pass) {
    console.error("Contact form: GMAIL_USER or GMAIL_APP_PASSWORD is not set.");
    return { status: "failed", values };
  }

  try {
    await nodemailer
      .createTransport({ service: "gmail", auth: { user, pass } })
      .sendMail({
        from: { name: "Portfolio", address: user },
        to: profile.email,
        replyTo: { name: values.name, address: values.email },
        subject: `Portfolio: ${values.name}`,
        text: `${values.message}\n\n${values.name} <${values.email}>`,
      });
  } catch (error) {
    console.error("Contact form: sending failed.", error);
    return { status: "failed", values };
  }

  return { status: "sent", values: empty };
}
