"use client";

import { LoaderCircle, Send } from "lucide-react";
import {
  createContext,
  use,
  useActionState,
  useId,
  useState,
} from "react";
import { sendMessage, type ContactState, type ContactValues } from "@/app/actions";

const initialState: ContactState = {
  status: "idle",
  values: { name: "", email: "", message: "" },
};

const input =
  "mt-2 w-full rounded-lg border border-line bg-bg px-3 py-2.5 text-base placeholder:text-muted sm:text-sm";

function useSharedForm() {
  const [state, action, pending] = useActionState(sendMessage, initialState);
  const [values, setValues] = useState(initialState.values);
  const [seen, setSeen] = useState(state);
  // Each reply carries what the fields should hold next: empty once sent.
  if (seen !== state) {
    setSeen(state);
    setValues(state.values);
  }
  const bind = (key: keyof ContactValues) => ({
    name: key,
    value: values[key],
    onChange: (
      event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    ) => setValues({ ...values, [key]: event.target.value }),
  });

  return { state, action, pending, values, bind };
}

const SharedForm = createContext<ReturnType<typeof useSharedForm> | null>(null);

/** One draft and one result for every contact form inside it. */
export function ContactFormProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return <SharedForm value={useSharedForm()}>{children}</SharedForm>;
}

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
  const { state, action, pending, values, bind } = use(SharedForm)!;
  // The form is on the page twice: inline, and in the dialog on phones.
  const messageId = useId();

  return (
    <form action={action} className="mt-5 space-y-4">
      <label className="block text-sm font-medium">
        {labels.name}
        <input
          {...bind("name")}
          required
          maxLength={100}
          autoComplete="name"
          placeholder={labels.namePlaceholder}
          className={input}
        />
      </label>
      <label className="block text-sm font-medium">
        {labels.email}
        <input
          {...bind("email")}
          type="email"
          required
          maxLength={254}
          autoComplete="email"
          placeholder="email@example.com"
          className={input}
        />
      </label>
      <div>
        <div className="flex justify-between text-sm">
          <label htmlFor={messageId} className="font-medium">
            {labels.message}
          </label>
          <span aria-hidden className="text-muted">
            {values.message.length} / 2000
          </span>
        </div>
        <textarea
          id={messageId}
          {...bind("message")}
          required
          maxLength={2000}
          rows={6}
          placeholder={labels.messagePlaceholder}
          className={`${input} resize-y`}
        />
      </div>
      <div aria-hidden className="hidden">
        <input name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <button
        type="submit"
        disabled={pending}
        className="flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-accent text-sm font-medium text-on-accent hover:opacity-90 disabled:cursor-wait disabled:opacity-60"
      >
        {pending ? (
          <LoaderCircle aria-hidden className="size-4 motion-safe:animate-spin" />
        ) : (
          <Send aria-hidden className="size-4" />
        )}
        {pending ? labels.sending : labels.send}
      </button>
      <p role="status" className="text-sm empty:hidden">
        {!pending && state.status !== "idle" ? labels[state.status] : null}
      </p>
    </form>
  );
}
