// Shared by the contact form and its server action, whose own file may only
// export async functions.

/** Longest text each field accepts. */
export const limits = { name: 100, email: 254, message: 2000 };

export type ContactValues = Record<keyof typeof limits, string>;
export type ContactState = {
  status: "idle" | "sent" | "invalid" | "limited" | "failed";
  // Sent back so the fields keep their text when sending does not succeed.
  values: ContactValues;
};

export const emptyValues: ContactValues = { name: "", email: "", message: "" };
