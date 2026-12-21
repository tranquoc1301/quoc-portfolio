"use client"; // Error boundaries must be Client Components

import { StatusView } from "@/components/status-view";
import "./globals.css";

// Replaces the root layout when it fails, so it needs its own <html> and
// <body>. StatusView picks the language from the URL.
export default function GlobalError({ retry }: { retry: () => void }) {
  return (
    <html lang="en">
      <body className="bg-bg font-sans text-fg antialiased">
        <StatusView kind="error" retry={retry} />
      </body>
    </html>
  );
}
