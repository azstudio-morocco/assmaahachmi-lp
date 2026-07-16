import type { ReactNode } from "react";
import { LanguageSwitcher } from "@/components/language-switcher";
import { useLocale } from "@/i18n";
import { localizedPath } from "@/i18n/types";

const navItems = [
  { key: "home" as const, hash: "#home" },
  { key: "about" as const, hash: "#about" },
  { key: "services" as const, hash: "#services" },
  { key: "process" as const, hash: "#processus" },
  { key: "testimonials" as const, hash: "#stories" },
];

export function InnerPageLayout({ children }: { children: ReactNode }) {
  const { locale, dict } = useLocale();
  const homePath = localizedPath(locale);

  return (
    <div className="min-h-screen bg-background font-sans text-foreground antialiased">
      <header className="sticky top-0 z-40 border-b border-border bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6">
          <a href={homePath} className="inline-flex items-center">
            <img
              src="/AssmaaH-logo-dark.png"
              alt="Assmaa Hachmi"
              className="h-11 w-auto sm:h-12 lg:h-14"
            />
          </a>

          <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
            {navItems.map((item) => (
              <a
                key={item.hash}
                href={`${homePath}${item.hash}`}
                className="text-foreground transition hover:text-primary"
              >
                {dict.nav[item.key]}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <a
              href={`${homePath}#contact`}
              className="inline-flex items-center rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition hover:bg-primary/90 sm:px-5 sm:py-2.5 sm:text-sm"
            >
              {dict.common.requestCall}
            </a>
          </div>
        </div>
      </header>

      {children}
    </div>
  );
}
