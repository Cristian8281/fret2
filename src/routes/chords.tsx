import { createFileRoute, Navigate } from "@tanstack/react-router";

export const Route = createFileRoute("/chords")({
  component: () => <Navigate to="/marks" />,
});
