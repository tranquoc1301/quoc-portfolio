"use client"; // Error boundaries must be Client Components

import { StatusView } from "@/components/status-view";

export default function Error({ retry }: { retry: () => void }) {
  return <StatusView kind="error" retry={retry} />;
}
