import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: Index,
});

export default function Index() {
  return <main className="p-8 grid content-center gap-4">Hi</main>;
}
