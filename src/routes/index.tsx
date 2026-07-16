import { createFileRoute, redirect } from "@tanstack/react-router";
import { resolveLocale } from "@/i18n/detect-locale";

export const Route = createFileRoute("/")({
  beforeLoad: () => {
    const locale = resolveLocale();
    throw redirect({ to: "/$locale", params: { locale }, replace: true });
  },
});
