import { Navigate, createFileRoute } from "@tanstack/react-router";

// The starter template's private application surface is intentionally not part
// of this public company website. Send accidental visits back to the homepage.
export const Route = createFileRoute("/app")({
  component: () => <Navigate to="/" />,
});
