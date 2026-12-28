---
name: ui-check
description: Verify a UI change of this portfolio in a real browser, across languages, themes and screen sizes. Use after editing anything in app/, components/, content/ or app/globals.css that changes what a visitor sees, and before calling such a change done.
---

# ui-check

Uses the `chrome-devtools` MCP tools (load them with ToolSearch if deferred).

## 1. Server

Next.js runs one dev server per project directory, so look for a running one
first (`curl -sf http://localhost:3000/en`, then port 3457). Reuse it and leave
it running afterwards and use its port. Otherwise start your own in the
background:

```bash
bun dev --port 3457
```

Wait until `curl -sf http://localhost:<port>/en` succeeds, where `<port>` is the
server you reuse or 3457 for your own, and open pages on that same port.

## 2. Scope

Check the pages the change touches: `/{locale}`, `/{locale}/experience` and
`/{locale}/projects/{slug}`.

| Axis     | Values                              |
| -------- | ----------------------------------- |
| Language | `en`, `vi`, `ja`                    |
| Theme    | light, dark                         |
| Screen   | mobile `375x812`, desktop `1440x900` |

Don't screenshot all 12 combinations by default:

- Look at `en` in all four theme and screen combinations.
- For `vi` and `ja`, check mobile, where longer or wider text breaks first.
  Check them on desktop too if the change touches layout or text width.

Set theme and size with `emulate` (color scheme and viewport). A theme saved in
`localStorage` overrides the emulated scheme, so clear it first:
`localStorage.removeItem("theme"); delete document.documentElement.dataset.theme`.

## 3. What to check on each page

- The changed element looks and behaves as intended (click it, use the keyboard).
- No horizontal overflow:
  `document.documentElement.scrollWidth <= window.innerWidth`.
- `list_console_messages` shows no errors, including hydration errors.
- Sections animate in on scroll, so scroll to a section before judging it blank.

If a tool answers "No page found", call `list_pages` and select a page again;
the browser may have restarted.

## 4. Clean up

Close every page you opened and stop the dev server only if you started it.

## 5. Report

Say which combinations you checked, what failed, and what you did not check.
