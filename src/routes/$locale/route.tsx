import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { LocaleProvider } from "@/i18n/locale-context";
import { isLocale } from "@/i18n/types";

export const Route = createFileRoute("/$locale")({
  beforeLoad: ({ params }) => {
    if (!isLocale(params.locale)) {
      throw redirect({ to: "/$locale", params: { locale: "fr" }, replace: true });
    }
  },
  component: LocaleLayout,
});

function LocaleLayout() {
  const { locale } = Route.useParams();

  return (
    <LocaleProvider locale={locale}>
      <Outlet />
    </LocaleProvider>
  );
}
