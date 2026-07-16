import { useLocation, useParams } from "@tanstack/react-router";
import { saveLocale } from "@/i18n/detect-locale";
import { localizedPath, stripLocalePrefix, type Locale } from "@/i18n/types";

export function LanguageSwitcher() {
  const { locale } = useParams({ from: "/$locale" });
  const location = useLocation();
  const pathWithoutLocale = stripLocalePrefix(location.pathname);

  return (
    <div
      className="inline-flex items-center rounded-full border border-border/80 bg-background/80 p-0.5 text-xs font-semibold"
      role="group"
      aria-label="Choisir la langue"
    >
      {(["fr", "ar"] as const).map((code) => {
        const isActive = locale === code;
        const href = `${localizedPath(code, pathWithoutLocale)}${location.hash}`;

        return (
          <a
            key={code}
            href={href}
            onClick={() => saveLocale(code)}
            className={`rounded-full px-2.5 py-1 transition ${
              isActive
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
            aria-current={isActive ? "true" : undefined}
          >
            {code === "fr" ? "FR" : "عربي"}
          </a>
        );
      })}
    </div>
  );
}
