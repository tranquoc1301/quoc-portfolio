import { StatusView } from "@/components/status-view";

// For notFound() inside a page, such as an unknown project. URLs that match no
// route at all get app/global-not-found.tsx.
export default function NotFound() {
  return (
    <>
      <title>404</title>
      <StatusView kind="notFound" />
    </>
  );
}
