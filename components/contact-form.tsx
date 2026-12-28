"use client";

import { CircleAlert, CircleCheck, LoaderCircle, Send, TriangleAlert } from "lucide-react";
import { createContext, use, useActionState, useEffect, useId, useRef, useState } from "react";
import { sendMessage } from "@/app/actions";
import { primary } from "@/components/ui/styles";
import type { Dictionary } from "@/content/dictionaries/en";
import {
  emptyValues,
  fields,
  limits,
  type ContactState,
  type ContactValues,
} from "@/lib/contact";

const initialState: ContactState = { status: "idle", values: emptyValues };
const draftKey = "portfolio:contact-draft:v1";

function readDraft(): ContactValues | null {
  try {
    const draft = JSON.parse(sessionStorage.getItem(draftKey) ?? "null");
    if (draft && fields.every((key) =>
      typeof draft[key] === "string" && draft[key].length <= limits[key]
    )) {
      const { name, email, message } = draft;
      return { name, email, message };
    }
  } catch {
    return null; // Storage may be blocked or contain invalid JSON.
  }
  return emptyValues;
}

function useContactDraft(reply: ContactState) {
  // A pre-hydration server reply takes precedence over session storage.
  const [draft, setDraft] = useState<ContactValues | null>(
    reply.status === "idle" ? null : reply.values,
  );
  const [seen, setSeen] = useState(reply);
  const [edited, setEdited] = useState(false);

  useEffect(() => {
    // Let any edits replayed during hydration win the race with restoration.
    queueMicrotask(() => {
      const saved = readDraft();
      setDraft((current) => current ?? saved ?? emptyValues);
    });

    // Back/Forward can restore a frozen page from before a locale switch.
    function resume(event: PageTransitionEvent) {
      if (!event.persisted) return;
      const saved = readDraft();
      if (saved) {
        setEdited(true);
        setDraft(saved);
      }
    }
    window.addEventListener("pageshow", resume);
    return () => window.removeEventListener("pageshow", resume);
  }, []);

  useEffect(() => {
    if (!draft) return;
    try {
      if (fields.some((key) => draft[key])) {
        sessionStorage.setItem(draftKey, JSON.stringify(draft));
      } else {
        sessionStorage.removeItem(draftKey);
      }
    } catch {
      // Keep the shared in-memory draft even if storage is unavailable.
    }
  }, [draft]);

  // Edits after submit invalidate the reply, including a successful reset.
  if (seen !== reply) {
    setSeen(reply);
    if (!edited && reply.status === "sent") setDraft(emptyValues);
  }

  function edit(key: keyof ContactValues, value: string) {
    setEdited(true);
    setDraft((current) => ({ ...(current ?? emptyValues), [key]: value }));
  }

  return {
    values: draft ?? emptyValues,
    state: edited ? initialState : reply,
    onSubmit: () => setEdited(false),
    edit,
  };
}

function useSharedForm() {
  const [reply, action, pending] = useActionState(sendMessage, initialState);
  return { ...useContactDraft(reply), action, pending };
}

const SharedForm = createContext<ReturnType<typeof useSharedForm> | null>(null);

/** One draft and one result for every contact form inside it. */
export function ContactFormProvider({ children }: { children: React.ReactNode }) {
  return <SharedForm value={useSharedForm()}>{children}</SharedForm>;
}

const input =
  "mt-2 w-full rounded-lg border border-input-border bg-bg px-3 py-2.5 text-base placeholder:text-placeholder transition-colors duration-150 hover:border-muted focus:border-accent aria-invalid:border-error sm:text-sm";

const feedback = {
  sent: [CircleCheck, "text-success"],
  invalid: [CircleAlert, "text-error"],
  failed: [CircleAlert, "text-error"],
  limited: [TriangleAlert, "text-warning"],
} as const;

export function ContactForm({
  labels,
  email,
}: {
  labels: Dictionary["contactForm"];
  email: string;
}) {
  const { state, action, pending, values, edit, onSubmit } = use(SharedForm)!;
  const id = useId();
  const form = useRef<HTMLFormElement>(null);
  const status = pending ? "idle" : state.status;
  const errors = status === "invalid" ? state.errors : undefined;

  useEffect(() => {
    if (errors && form.current?.getClientRects().length) {
      form.current.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    }
  }, [errors]);

  const bind = (key: keyof ContactValues) => ({
    id: `${id}-${key}`,
    name: key,
    required: true,
    maxLength: limits[key],
    value: values[key],
    "aria-invalid": !!errors?.[key],
    "aria-describedby": errors?.[key] ? `${id}-${key}-error` : undefined,
    onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      edit(key, event.target.value),
  });

  function guidance(key: keyof ContactValues) {
    const error = errors?.[key];
    return error && (
      <p id={`${id}-${key}-error`} className="mt-1 text-sm text-error">
        {labels[error].replace("{limit}", String(limits[key]))}
      </p>
    );
  }

  const [Icon, tone] = status === "idle" ? [null, ""] : feedback[status];

  return (
    <form ref={form} action={action} onSubmit={onSubmit} noValidate className="mt-5 space-y-4">
      {(["name", "email"] as const).map((key) => (
        <div key={key}>
          <label htmlFor={`${id}-${key}`} className="block text-sm font-medium">
            {labels[key]}
          </label>
          <input
            {...bind(key)}
            type={key === "email" ? "email" : "text"}
            autoComplete={key}
            placeholder={key === "email" ? "email@example.com" : labels.namePlaceholder}
            className={input}
          />
          {guidance(key)}
        </div>
      ))}
      <div>
        <div className="flex justify-between gap-2 text-sm">
          <label htmlFor={`${id}-message`} className="font-medium">
            {labels.message}
          </label>
          <span aria-hidden className="text-muted">
            {values.message.length} / {limits.message}
          </span>
        </div>
        <textarea
          {...bind("message")}
          rows={6}
          placeholder={labels.messagePlaceholder}
          className={`${input} resize-y`}
        />
        {guidance("message")}
      </div>
      <div aria-hidden className="hidden">
        <input name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <button
        type="submit"
        disabled={pending}
        className={`${primary} w-full`}
      >
        {pending ? (
          <LoaderCircle aria-hidden className="size-4 motion-safe:animate-spin" />
        ) : (
          <Send aria-hidden className="size-4" />
        )}
        {pending ? labels.sending : labels.send}
      </button>
      <div role="status" className={`flex items-start gap-2 text-sm empty:mt-0 ${tone}`}>
        {pending && <span className="sr-only">{labels.sending}</span>}
        {Icon && status !== "idle" && (
          <>
            <Icon aria-hidden className="mt-0.5 size-4 shrink-0" />
            <p className="min-w-0 wrap-anywhere">
              {labels[status]}
              {status === "failed" && (
                <a href={`mailto:${email}`} className="block text-accent underline underline-offset-4 transition-colors duration-150 hover:decoration-2 active:text-fg">
                  {email}
                </a>
              )}
            </p>
          </>
        )}
      </div>
    </form>
  );
}
