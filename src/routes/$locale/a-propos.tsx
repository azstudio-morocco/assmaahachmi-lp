import { createFileRoute } from "@tanstack/react-router";
import { InnerPageLayout } from "@/components/inner-page-layout";
import aproposImg from "@/assets/A-propos.jpg";
import { formationImages, mediaInterventionImages } from "@/data/a-propos-gallery";
import { useLocale } from "@/i18n";
import { localizedPath } from "@/i18n/types";

export const Route = createFileRoute("/$locale/a-propos")({
  component: AproposPage,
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

function AproposPage() {
  const { locale, dict } = useLocale();
  const page = dict.aboutPage;

  return (
    <InnerPageLayout>
      <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <header className="max-w-4xl">
          <p className="text-sm font-medium text-muted-foreground">{page.eyebrow}</p>
          <h1 className="mt-3 font-display text-3xl leading-tight sm:text-4xl">
            <span className="text-primary">{page.titleName}</span>
            {page.titleRest}
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{page.intro}</p>
        </header>

        <section className="mt-10 grid gap-8 lg:grid-cols-[280px_1fr] lg:items-start">
          <div className="overflow-hidden rounded-2xl border border-border bg-card ring-1 ring-border/40 lg:sticky lg:top-28 lg:self-start">
            <img
              src={aproposImg}
              alt={page.imageAlt}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="space-y-5 text-base leading-relaxed text-foreground/90">
            {page.paragraphs.map((paragraph) => (
              <RichParagraph key={paragraph.slice(0, 32)} text={paragraph} />
            ))}
          </div>
        </section>

        <section className="mt-16 border-t border-border pt-16">
          <p className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <span className="h-px w-8 bg-muted-foreground" /> {page.formations.eyebrow}
          </p>
          <h2 className="mt-4 font-display text-2xl leading-tight sm:text-3xl md:text-4xl">
            {page.formations.titleBefore}
            <em className="italic text-primary">{page.formations.titleEmphasis}</em>
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground">
            {page.formations.intro}
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {formationImages.map((src, index) => (
              <figure
                key={page.formations.photoAlts[index]}
                className="group overflow-hidden rounded-2xl border border-border bg-card ring-1 ring-border/40"
              >
                <img
                  src={src}
                  alt={page.formations.photoAlts[index]}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </figure>
            ))}
          </div>
        </section>

        <section className="mt-16 border-t border-border pt-16">
          <p className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <span className="h-px w-8 bg-muted-foreground" /> {page.media.eyebrow}
          </p>
          <h2 className="mt-4 font-display text-2xl leading-tight sm:text-3xl md:text-4xl">
            {page.media.titleBefore}
            <em className="italic text-primary">{page.media.titleEmphasis}</em>
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground">
            {page.media.intro}
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {mediaInterventionImages.map((src, index) => (
              <figure
                key={page.media.photoAlts[index]}
                className="group overflow-hidden rounded-2xl border border-border bg-card ring-1 ring-border/40"
              >
                <img
                  src={src}
                  alt={page.media.photoAlts[index]}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </figure>
            ))}
          </div>
        </section>

        <div className="mt-10">
          <a
            href={localizedPath(locale)}
            className="inline-flex items-center text-sm font-semibold text-primary transition hover:underline"
          >
            {page.backLink}
          </a>
        </div>
      </main>
    </InnerPageLayout>
  );
}
