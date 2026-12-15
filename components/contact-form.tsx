"use client";

import { useActionState, useState } from "react";
import { sendMessage, type ContactState } from "@/app/actions";

const initialState: ContactState = {
  status: "idle",
  values: { name: "", email: "", message: "" },
};

const input =
  "mt-2 w-full rounded-lg border border-line bg-bg px-3 py-2.5 text-base placeholder:text-muted sm:text-sm";

export function ContactForm({
  labels,
}: {
  labels: {
    name: string;
    namePlaceholder: string;
    email: string;
    message: string;
    messagePlaceholder: string;
    send: string;
    sending: string;
    sent: string;
    invalid: string;
    limited: string;
    failed: string;
  };
}) {
  const [state, action, pending] = useActionState(sendMessage, initialState);
  const [length, setLength] = useState(0);

  return (
    <form
      action={action}
      // React resets the form after the action, back to the returned values.
      onReset={(event) => {
        const area = event.currentTarget.elements.namedItem("message");
        setLength((area as HTMLTextAreaElement).defaultValue.length);
      }}
      className="mt-5 space-y-4"
    >
      <label className="block text-sm font-medium">
        {labels.name}
        <input
          name="name"
          required
          maxLength={100}
          autoComplete="name"
          placeholder={labels.namePlaceholder}
          defaultValue={state.values.name}
          className={input}
        />
      </label>
      <label className="block text-sm font-medium">
        {labels.email}
        <input
          name="email"
          type="email"
          required
          maxLength={254}
          autoComplete="email"
          placeholder="email@example.com"
          defaultValue={state.values.email}
          className={input}
        />
      </label>
      <div>
        <div className="flex justify-between text-sm">
          <label htmlFor="message" className="font-medium">
            {labels.message}
          </label>
          <span aria-hidden className="text-muted">
            {length} / 2000
          </span>
        </div>
        <textarea
          id="message"
          name="message"
          required
          maxLength={2000}
          rows={6}
          placeholder={labels.messagePlaceholder}
          defaultValue={state.values.message}
          onChange={(event) => setLength(event.target.value.length)}
          className={`${input} resize-y`}
        />
      </div>
      <div aria-hidden className="hidden">
        <input name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <button
        type="submit"
        disabled={pending}
        className="h-11 w-full cursor-pointer rounded-full bg-accent text-sm font-medium text-on-accent hover:opacity-90 disabled:cursor-wait disabled:opacity-60"
      >
        {pending ? labels.sending : labels.send}
      </button>
      <p role="status" className="text-sm empty:hidden">
        {!pending && state.status !== "idle" ? labels[state.status] : null}
      </p>
    </form>
  );
}
