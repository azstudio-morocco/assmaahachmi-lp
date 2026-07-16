import { createFileRoute } from "@tanstack/react-router";
import { CONTACT_EMAIL, CONTACT_MAILTO } from "@/lib/contact";
import { InnerPageLayout } from "@/components/inner-page-layout";
import { useLocale } from "@/i18n";
import { localizedPath } from "@/i18n/types";

export const Route = createFileRoute("/$locale/politique-confidentialite")({
  component: PolitiqueConfidentialitePage,
});

function RichParagraph({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);

  return (
    <p>
      {parts.map((part, index) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={index} className="font-semibold text-foreground">
            {part.slice(2, -2)}
          </strong>
        ) : (
          <span key={index}>{part}</span>
        ),
      )}
    </p>
  );
}

function PolitiqueConfidentialitePage() {
  const { locale, dict } = useLocale();
  const page = dict.privacyPage;

  return (
    <InnerPageLayout>
      <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <a
          href={localizedPath(locale)}
          className="inline-flex items-center text-sm font-medium text-primary transition hover:underline"
        >
          {page.backLink}
        </a>

        <header className="mt-4 max-w-3xl">
          <p className="text-sm font-medium text-muted-foreground">{page.eyebrow}</p>
          <h1 className="mt-3 font-display text-2xl leading-tight sm:text-3xl">{page.title}</h1>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{page.intro}</p>
        </header>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-foreground">
          {page.sections.map((section) => (
            <section key={section.title} className="space-y-2">
              <h2 className="text-base font-semibold">{section.title}</h2>
              {section.paragraphs.map((paragraph) => (
                <RichParagraph key={paragraph.slice(0, 32)} text={paragraph} />
              ))}
              {section.bullets && (
                <ul className="list-disc space-y-1 ps-6">
                  {section.bullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              {section.contactPrompt && (
                <p>
                  {section.contactPrompt}{" "}
                  <a href={CONTACT_MAILTO} className="text-primary hover:underline">
                    {CONTACT_EMAIL}
                  </a>
                  {section.contactSuffix ?? ""}
                </p>
              )}
            </section>
          ))}
        </div>
      </main>
    </InnerPageLayout>
  );
}
