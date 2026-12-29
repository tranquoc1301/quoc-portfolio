// Starts the production build and checks what `next build` cannot: status codes
// and locale redirects. Run `bun run build` first.
import { spawn } from "node:child_process";
import { constants } from "node:os";
import { setTimeout as sleep } from "node:timers/promises";
import { defaultLocale, locales } from "@/content/i18n";
import { config } from "@/proxy";

// Not 3000, so it can run next to `bun dev`.
const port = process.env.SMOKE_PORT ?? "3123";
const origin = `http://localhost:${port}`;
const failures: string[] = [];

function check(name: string, actual: unknown, expected: unknown) {
  const ok = actual === expected;
  console.log(`${ok ? "ok  " : "FAIL"} ${name}`);
  if (!ok) failures.push(`${name}: expected ${expected}, got ${actual}`);
}

const get = (path: string, headers?: HeadersInit) =>
  fetch(origin + path, {
    headers,
    redirect: "manual",
    signal: AbortSignal.timeout(10_000),
  });

async function waitForServer() {
  for (let i = 0; i < 60; i++) {
    // Also covers a port already in use, so another server is never tested.
    if (server.exitCode !== null || server.signalCode !== null)
      throw new Error("next start exited early");
    if (ready) return;
    await sleep(500);
  }
  throw new Error("next start was not ready after 30 seconds");
}

async function checkPages() {
  const sitemap = await get("/sitemap.xml");
  check("/sitemap.xml is 200", sitemap.status, 200);
  const paths = [...(await sitemap.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map(
    ([, url]) => new URL(url).pathname,
  );

  for (const locale of locales)
    check(`sitemap lists /${locale}`, paths.includes(`/${locale}`), true);

  for (const path of paths) {
    const response = await get(path);
    check(`${path} is 200`, response.status, 200);
    const lang = (await response.text()).match(/<html[^>]*\slang="([^"]+)"/)?.[1];
    check(`${path} has its own lang`, lang, path.split("/")[1]);
  }

  check("/robots.txt is 200", (await get("/robots.txt")).status, 200);
}

async function checkNotFound() {
  for (const locale of locales)
    for (const path of [`/${locale}/no-such-page`, `/${locale}/projects/no-such-project`])
      check(`${path} is 404`, (await get(path)).status, 404);
}

async function checkRedirects() {
  const cases: [path: string, language: string, target: string][] = [
    ...locales.map((l): [string, string, string] => ["/", l, `/${l}`]),
    ["/", "ja-JP,en;q=0.5", "/ja"],
    ["/", "en;q=0.5,vi;q=0.9", "/vi"],
    ["/", "fr", `/${defaultLocale}`],
    ["/experience", "vi", "/vi/experience"],
  ];
  for (const [path, language, target] of cases) {
    const response = await get(path, { "accept-language": language });
    const name = `${path} for "${language}"`;
    const location = response.headers.get("location");
    check(`${name} redirects`, response.status, 307);
    check(
      `${name} goes to ${target}`,
      location && new URL(location, origin).pathname,
      target,
    );
  }
}

// A locale missing from the matcher only makes its pages slower, so no response
// shows it. The matcher has no path-to-regexp syntax and works as a plain RegExp.
function checkMatcher() {
  const matcher = new RegExp(`^${config.matcher[0]}$`);
  check("proxy runs on /", matcher.test("/"), true);
  for (const locale of locales)
    for (const path of [`/${locale}`, `/${locale}/experience`])
      check(`proxy skips ${path}`, matcher.test(path), false);
}

let ready = false;
let output = "";
const server = spawn("node_modules/.bin/next", ["start", "-p", port], {
  stdio: ["ignore", "pipe", "inherit"],
});
server.on("error", (error) => console.error(error));
// A failed spawn emits "error" and may never emit "exit".
const exited = new Promise<void>((resolve) => {
  server.once("exit", () => resolve());
  server.once("error", () => resolve());
});
server.stdout.on("data", (chunk: Buffer) => {
  process.stdout.write(chunk);
  if (ready) return;
  // "Ready" can be split across chunks, so keep the end of the last ones.
  output += chunk.toString();
  ready = output.includes("Ready");
  output = output.slice(-100);
});

// Without this, stopping the script would leave the server holding the port.
// `once` lets a second signal end the script at once if the server hangs.
for (const signal of ["SIGINT", "SIGTERM", "SIGHUP"] as const)
  process.once(signal, async () => {
    server.kill();
    await exited;
    process.exit(128 + constants.signals[signal]);
  });

try {
  checkMatcher();
  await waitForServer();
  await checkPages();
  await checkNotFound();
  await checkRedirects();
} catch (error) {
  failures.push(String(error));
} finally {
  server.kill();
  await exited;
}

if (failures.length > 0) {
  console.error(`\n${failures.length} failed:\n${failures.join("\n")}`);
  process.exit(1);
}
console.log("\nAll smoke checks passed.");
process.exit(0);
