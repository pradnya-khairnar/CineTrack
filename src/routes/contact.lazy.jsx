import { createLazyFileRoute } from "@tanstack/react-router";
import Contact from "../components/Contact";

export const Route = createLazyFileRoute("/contact")({
  component: Contact,
});
