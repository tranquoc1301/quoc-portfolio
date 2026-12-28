export const card = "rounded-2xl border border-line bg-surface";
export const container = "mx-auto w-full max-w-5xl px-5 sm:px-8";
export const tag =
  "rounded-full bg-tag-bg px-2.5 py-1 text-xs font-medium text-tag-fg";
const button =
  "inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full px-5 text-sm font-medium transition-[background-color,border-color,opacity] duration-150 disabled:cursor-wait disabled:opacity-60";
export const primary = `${button} bg-accent text-on-accent hover:not-disabled:bg-accent/90 active:not-disabled:bg-accent/85`;
export const outline = `${button} border border-input-border bg-surface hover:border-accent active:bg-tag-bg`;
export const textLink =
  "inline-flex min-h-11 min-w-11 items-center gap-1 text-sm font-medium text-accent underline decoration-transparent underline-offset-4 transition-[color,text-decoration-color] duration-150 hover:decoration-current focus-visible:decoration-current active:text-fg";
export const external = { target: "_blank", rel: "noopener noreferrer" };
