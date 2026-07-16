import { createFileRoute } from "@tanstack/react-router";
import { InnerPageLayout } from "@/components/inner-page-layout";
import { useLocale } from "@/i18n";
import { localizedPath } from "@/i18n/types";
import serviceCoachingIndividuelImg from "@/assets/Coaching-individuel.jpg";
import serviceHypnoseImg from "@/assets/Hypnose-accompagnement.webp";
import serviceCoachingProImg from "@/assets/Coaching-professionnel.jpg";
import serviceFormationImg from "@/assets/Formation-entreprise.webp";
import serviceTeamBuildingImg from "@/assets/Team-Building-Ateliers.webp";
import serviceConferencesImg from "@/assets/Conferences.jpg";
import serviceParentsAdosImg from "@/assets/Accompagnement-parents-adolescents.webp";

const serviceImages = [
  serviceCoachingIndividuelImg,
  serviceHypnoseImg,
  serviceCoachingProImg,
  serviceFormationImg,
  serviceTeamBuildingImg,
  serviceConferencesImg,
  serviceParentsAdosImg,
];

export const Route = createFileRoute("/$locale/mes-services")({
  component: MesServicesPage,
});

function MesServicesPage() {
  const { locale, dict } = useLocale();
  const { servicesPage } = dict;

  return (
    <InnerPageLayout>
      <main className="min-h-screen bg-background text-foreground">
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
          <a
            href={localizedPath(locale)}
            className="inline-flex items-center text-sm font-medium text-primary transition hover:underline"
          >
            {servicesPage.backLink}
          </a>
          <h1 className="mt-4 font-display text-3xl leading-tight sm:text-4xl">
            {servicesPage.title}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground">
            {servicesPage.intro}
          </p>

          <div className="mt-10 space-y-6">
            {servicesPage.services.map((service, index) => (
              <article
                key={service.title}
                className="overflow-hidden rounded-2xl border border-border bg-card ring-1 ring-border/40"
              >
                <div className="grid gap-0 md:grid-cols-[250px_1fr]">
                  <div className="h-full bg-muted">
                    <img
                      src={serviceImages[index]}
                      alt={service.title}
                      loading="lazy"
                      className="h-full min-h-[220px] w-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-xs font-semibold uppercase tracking-wide text-primary/80">
                      {servicesPage.serviceLabel} {index + 1}
                    </p>
                    <h2 className="mt-2 font-display text-xl leading-tight sm:text-2xl">
                      {service.title}
                    </h2>
                    {"intro" in service && service.intro && (
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        {service.intro}
                      </p>
                    )}
                    <ul className="mt-4 grid gap-2 text-sm leading-relaxed text-foreground/90 sm:grid-cols-2">
                      {service.items.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/70" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    {"note" in service && service.note && (
                      <p className="mt-4 text-xs text-muted-foreground italic">{service.note}</p>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </InnerPageLayout>
  );
}
