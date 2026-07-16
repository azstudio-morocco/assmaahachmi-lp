import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowRight,
  Play,
  Menu,
  X,
  Quote,
  ChevronLeft,
  ChevronRight,
  Instagram,
  Facebook,
  Youtube,
  Mail,
  Phone,
  Users,
  Calendar,
  Globe,
  Briefcase,
  MessageCircle,
  Search,
  Handshake,
  Rocket,
  Trophy,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import heroImg from "@/assets/hero-bg.jpg";
import studioImg from "@/assets/studio-setup.jpg";
import serviceCoachingIndividuelImg from "@/assets/Coaching-individuel.jpg";
import serviceHypnoseImg from "@/assets/Hypnose-accompagnement.webp";
import serviceCoachingProImg from "@/assets/Coaching-professionnel.jpg";
import serviceFormationImg from "@/assets/Formation-entreprise.webp";
import video1 from "@/assets/video-1.mp4";
import video2 from "@/assets/video-2.mp4";
import video3 from "@/assets/video-3.mp4";
import video4 from "@/assets/video-4.mp4";
import {
  CONTACT_EMAIL,
  CONTACT_MAILTO,
  submitContactForm,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
} from "@/lib/contact";
import { getDictionary, useLocale } from "@/i18n";
import { localizedPath, type Locale } from "@/i18n/types";
import { testimonials, testimonialDir } from "@/data/testimonials";
import { LanguageSwitcher } from "@/components/language-switcher";
import { PartnerMarquee } from "@/components/partner-marquee";

export const Route = createFileRoute("/$locale/")({
  head: ({ params }) => {
    const dict = getDictionary(params.locale as Locale);
    return {
      meta: [
        { title: dict.meta.homeTitle },
        {
          name: "description",
          content: dict.meta.homeDescription,
        },
        { name: "robots", content: "index, follow" },
      ],
      links: [{ rel: "canonical", href: `https://assmaahachmi.com/${params.locale}` }],
    };
  },
  component: Landing,
});

const navAnchors = [
  { key: "home" as const, href: "#home" },
  { key: "about" as const, href: "#about" },
  { key: "services" as const, href: "#services" },
  { key: "process" as const, href: "#processus" },
  { key: "testimonials" as const, href: "#stories" },
];

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}

const socialLinks = [
  { label: "Facebook", href: "https://www.facebook.com/AssmaaHachmi", icon: Facebook },
  { label: "Instagram", href: "https://www.instagram.com/assmaahachmi", icon: Instagram },
  { label: "YouTube", href: "https://www.youtube.com/@assmaahachmi4889", icon: Youtube },
  { label: "TikTok", href: "https://www.tiktok.com/@assmaahachmi", icon: TikTokIcon },
];

const statsConfig = [
  { icon: Users, key: "clients" as const },
  { icon: Calendar, key: "experience" as const },
  { icon: Briefcase, key: "projects" as const },
  { icon: Globe, key: "satisfaction" as const },
];

const serviceImages = [
  serviceCoachingIndividuelImg,
  serviceHypnoseImg,
  serviceCoachingProImg,
  serviceFormationImg,
];

const processStepMeta = [
  { icon: MessageCircle, bubbleClass: "from-[#b79cff] to-[#8f6ff0]", offsetClass: "pt-10" },
  { icon: Search, bubbleClass: "from-[#9f88ff] to-[#7853ea]", offsetClass: "pt-0" },
  { icon: Handshake, bubbleClass: "from-[#a98eff] to-[#6d47df]", offsetClass: "pt-14" },
  { icon: Rocket, bubbleClass: "from-[#9579ff] to-[#6240d8]", offsetClass: "pt-0" },
  { icon: Trophy, bubbleClass: "from-[#8b70fb] to-[#5534c8]", offsetClass: "pt-10" },
];

function Landing() {
  const { locale, dict, dir } = useLocale();
  const navLinks = navAnchors.map((item) => ({
    href: item.href,
    label: dict.nav[item.key],
  }));
  const [open, setOpen] = useState(false);
  const [tIndex, setTIndex] = useState(0);
  const [testimonialDialogOpen, setTestimonialDialogOpen] = useState(false);
  const [selectedTestimonial, setSelectedTestimonial] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [contactFormStatus, setContactFormStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [contactFormError, setContactFormError] = useState("");
  const videosSectionRef = useRef<HTMLElement | null>(null);
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);

  async function handleContactSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setContactFormStatus("loading");
    setContactFormError("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    const result = await submitContactForm({
      nom: String(formData.get("nom") ?? "").trim(),
      telephone: String(formData.get("telephone") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      message: String(formData.get("message") ?? "").trim(),
    });

    if (result.ok) {
      setContactFormStatus("success");
      form.reset();
      return;
    }

    setContactFormStatus("error");
    setContactFormError(result.error);
  }

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionEl = videosSectionRef.current;
    if (!sectionEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const videos = videoRefs.current.filter((video): video is HTMLVideoElement =>
          Boolean(video),
        );
        if (videos.length === 0) return;

        if (entry.isIntersecting) {
          videos.forEach((video, index) => {
            video.muted = index !== 0;
            void video.play().catch(() => {
              // Browsers may block unmuted autoplay; fallback to muted play.
              if (index === 0) {
                video.muted = true;
                void video.play().catch(() => {});
              }
            });
          });
        } else {
          videos.forEach((video) => {
            video.pause();
            video.muted = true;
          });
        }
      },
      { threshold: 0.55 },
    );

    observer.observe(sectionEl);
    return () => observer.disconnect();
  }, []);

  return (
    <div dir={dir} className="min-h-screen bg-background font-sans text-foreground antialiased">
      <section id="home" className="relative">
        <div className="relative min-h-screen min-h-[100svh] overflow-hidden bg-[#120f17] shadow-[0_24px_80px_rgba(0,0,0,0.45)] ring-1 ring-white/10">
          <img
            src={heroImg}
            alt="Coach en développement personnel dans un studio"
            width={1600}
            height={1200}
            loading="eager"
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover opacity-95"
          />
          <div className="absolute inset-0 bg-[linear-gradient(110deg,rgba(8,6,13,0.88)_10%,rgba(8,6,13,0.52)_45%,rgba(8,6,13,0.18)_70%,rgba(8,6,13,0.78)_100%)]" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/70" />

          <nav
            className={
              isScrolled
                ? "fixed inset-x-0 top-0 z-30 border-b border-black/10 bg-white"
                : "relative z-20 mx-auto max-w-7xl px-4 py-4 sm:px-6 sm:py-5"
            }
          >
            <div
              className={
                isScrolled
                  ? "mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4"
                  : "flex items-center justify-between rounded-full border border-white/25 bg-white/[0.03] px-3 py-2.5 backdrop-blur-xl sm:px-4 sm:py-3"
              }
            >
              <a href="#home" className="ml-1 flex shrink-0 items-center sm:ml-2">
                <img
                  src={isScrolled ? "/AssmaaH-logo-dark.png" : "/AssmaaH-logo-light.png"}
                  alt="Assmaa Hachmi Coaching & Consulting"
                  className="h-10 w-auto sm:h-12 lg:h-14"
                />
              </a>
              <ul
                className={
                  isScrolled
                    ? "hidden items-center gap-7 text-sm font-medium text-foreground/80 lg:flex"
                    : "hidden items-center gap-7 text-sm font-medium text-white/85 lg:flex"
                }
              >
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      className={
                        isScrolled
                          ? "transition-colors hover:text-foreground"
                          : "transition-colors hover:text-white"
                      }
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="flex items-center gap-2">
                <LanguageSwitcher />
                <a
                  href="#contact"
                  className={
                    isScrolled
                      ? "hidden rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 sm:inline-flex"
                      : "hidden rounded-full border border-white/30 bg-white/[0.08] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/[0.16] sm:inline-flex"
                  }
                >
                  {dict.common.requestCall}
                </a>
                <button
                  aria-label="Menu"
                  onClick={() => setOpen(!open)}
                  className={
                    isScrolled
                      ? "grid h-10 w-10 place-items-center rounded-md border border-border bg-background text-foreground lg:hidden"
                      : "grid h-10 w-10 place-items-center rounded-full border border-white/25 bg-black/35 text-white backdrop-blur lg:hidden"
                  }
                >
                  {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </button>
              </div>
            </div>
          </nav>

          {open && (
            <div
              className={
                isScrolled
                  ? "fixed inset-x-0 top-[68px] z-30 border-b border-border bg-white p-4 lg:hidden"
                  : "relative z-20 mx-4 mb-4 rounded-2xl border border-white/15 bg-black/45 p-4 backdrop-blur-xl lg:hidden"
              }
            >
              <ul className={isScrolled ? "grid gap-3 text-foreground" : "grid gap-3 text-white"}>
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className={
                        isScrolled
                          ? "block rounded-md px-3 py-2 text-sm font-medium hover:bg-muted"
                          : "block rounded-lg px-3 py-2 text-sm font-medium hover:bg-white/10"
                      }
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
                <li>
                  <div className="mt-2 flex justify-center">
                    <LanguageSwitcher />
                  </div>
                </li>
                <li>
                  <a
                    href="#contact"
                    onClick={() => setOpen(false)}
                    className={
                      isScrolled
                        ? "mt-2 inline-flex w-full items-center justify-center rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
                        : "mt-2 inline-flex w-full items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-foreground"
                    }
                  >
                    {dict.common.requestCall}
                  </a>
                </li>
              </ul>
            </div>
          )}

          <div className="relative z-10 mx-auto grid min-h-[calc(100svh-220px)] max-w-7xl place-items-center px-4 sm:px-6">
            <div className="mx-auto max-w-3xl text-center text-white lg:max-w-6xl">
              <h1 className="font-display text-2xl font-semibold leading-[1.1] tracking-tight sm:text-3xl md:text-4xl lg:text-3xl xl:text-4xl 2xl:text-5xl">
                {dict.hero.titleLine1}
                <br />
                {dict.hero.titleLine2}
              </h1>
              <div className="mt-8 flex flex-col items-center gap-4 sm:mt-9 sm:gap-5 lg:mt-10 lg:gap-6">
                <p className="max-w-xs text-sm leading-relaxed text-white/80 sm:max-w-sm lg:max-w-xl lg:text-base xl:text-lg">
                  {dict.hero.subtitle}
                </p>
                <div className="flex flex-col items-center gap-2">
                  <a
                    href="#contact"
                    data-cta-id="hero-primary"
                    className="group inline-flex items-center gap-3 rounded-full border border-white/25 bg-[#a79ac5]/70 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(0,0,0,0.35)] transition hover:bg-[#b5a9d2]/80"
                  >
                    {dict.common.requestCall}
                    <span className="grid h-6 w-6 place-items-center rounded-full bg-white text-[#362f48] transition group-hover:translate-x-0.5 rtl:rotate-180">
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </a>
                  <p className="text-xs text-white/55">{dict.common.responseTime}</p>
                </div>
                <p className="flex items-center gap-1.5 text-xs text-white/60">
                  <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-green-400" />
                  {dict.hero.urgency}
                </p>
              </div>
            </div>
          </div>

          <div
            id="hero-stats"
            className="absolute inset-x-3 bottom-3 z-10 rounded-xl border border-white/10 bg-black/45 p-4 backdrop-blur-md sm:inset-x-5 sm:bottom-5 sm:rounded-2xl sm:p-6"
          >
            <ul className="grid grid-cols-2 gap-3 text-white sm:grid-cols-4 sm:gap-6">
              {statsConfig.map((s) => (
                <li key={s.key} className="flex items-center gap-2 sm:gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/20 bg-white/[0.03] sm:h-10 sm:w-10">
                    <s.icon className="h-4 w-4 text-white/85" />
                  </span>
                  <div className="min-w-0">
                    <div className="font-display text-2xl leading-none tracking-tight sm:text-[30px]">
                      {dict.stats[s.key].value}
                    </div>
                    <div className="mt-1 text-[11px] leading-snug text-white/70 sm:truncate sm:text-xs">
                      {dict.stats[s.key].label}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-28">
        <h2 className="text-center font-display text-2xl text-foreground sm:text-3xl lg:text-4xl">
          {dict.partners.title}
        </h2>
        <PartnerMarquee />
      </section>

      <section id="about" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <span className="h-px w-8 bg-muted-foreground" /> {dict.about.eyebrow}
            </p>
            <h2 className="mt-4 font-display text-2xl leading-tight sm:text-3xl md:text-4xl">
              <span className="lg:hidden">
                {dict.about.titlePrefix}{" "}
                <em className="italic text-primary">
                  {dict.about.titleEmphasis1} {dict.about.titleEmphasis2}{" "}
                  {dict.about.titleEmphasis3}
                </em>
              </span>
              <span className="hidden lg:block">
                {dict.about.titlePrefix}
                <br />
                <em className="italic text-primary">{dict.about.titleEmphasis1}</em>
                <br />
                <em className="italic text-primary">{dict.about.titleEmphasis2}</em>
                <br />
                <em className="italic text-primary">{dict.about.titleEmphasis3}</em>
              </span>
            </h2>
            <div className="mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>{dict.about.bio1}</p>
              <p>{dict.about.bio2}</p>
              <p>{dict.about.bio3}</p>
            </div>
            <div className="mt-8">
              <a
                href={localizedPath(locale, "/a-propos")}
                className="group inline-flex items-center gap-2 rounded-full border border-primary/30 bg-background px-5 py-3 text-sm font-semibold text-primary transition hover:bg-primary/10"
              >
                {dict.about.readMore}
                <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary transition group-hover:translate-x-0.5 rtl:rotate-180">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl bg-muted">
              <img
                src={heroImg}
                alt="Assmaa Hachmi en séance"
                width={800}
                height={900}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <div className="absolute -right-2 bottom-10 w-56 rounded-2xl bg-card p-4 shadow-xl ring-1 ring-border sm:-right-6 sm:bottom-12 sm:w-72">
              <Quote className="h-5 w-5 text-primary/60" />
              <blockquote className="mt-3 text-sm leading-relaxed text-foreground/90">
                &ldquo;{dict.about.quote}&rdquo;
              </blockquote>
              <p className="mt-3 text-left text-xs font-medium text-primary">
                {dict.about.quoteAttribution}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="flex flex-col gap-6 sm:gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0 flex-1">
            <p className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <span className="h-px w-8 bg-muted-foreground" /> {dict.services.eyebrow}
            </p>
            <h2 className="mt-4 font-display text-2xl leading-tight sm:text-3xl lg:text-3xl xl:text-4xl">
              <span className="block lg:whitespace-nowrap">
                <span className="text-primary">{dict.services.titleLine1}</span>
              </span>
              <span className="block text-primary lg:whitespace-nowrap">
                {dict.services.titleLine2}
              </span>
            </h2>
          </div>
          <div className="flex shrink-0 lg:justify-end">
            <a
              href={localizedPath(locale, "/mes-services")}
              className="group inline-flex items-center gap-2 rounded-full border border-primary/30 bg-background px-5 py-3 text-sm font-semibold text-primary transition hover:bg-primary/10"
            >
              {dict.common.seeMore}
              <span className="grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary transition group-hover:translate-x-0.5 rtl:rotate-180">
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </a>
          </div>
        </div>
        <p className="mx-auto mt-8 max-w-4xl text-center text-base leading-relaxed text-muted-foreground">
          {dict.services.intro}
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {dict.services.items.map((s, index) => (
            <article
              key={s.title}
              className={`group relative flex h-full flex-col overflow-hidden rounded-2xl p-5 ring-1 transition ${index === 0 ? "bg-primary text-primary-foreground ring-primary" : "bg-card text-card-foreground ring-border hover:ring-primary/40"}`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${index === 0 ? "bg-primary-foreground/15 text-primary-foreground" : "bg-muted text-muted-foreground"}`}
                >
                  {s.date}
                </span>
                <span
                  className={`grid h-8 w-8 place-items-center rounded-full transition group-hover:translate-x-0.5 rtl:rotate-180 ${index === 0 ? "bg-primary-foreground text-primary" : "bg-foreground text-background"}`}
                >
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
              <h3 className="mt-6 font-display text-xl leading-tight">{s.title}</h3>
              <p
                className={`mt-3 text-sm leading-relaxed ${index === 0 ? "text-primary-foreground/85" : "text-muted-foreground"}`}
              >
                {s.desc}
              </p>
              <div className="mt-auto overflow-hidden rounded-xl pt-6">
                <img
                  src={serviceImages[index]}
                  alt={s.title}
                  width={800}
                  height={500}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        id="processus"
        className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-16 pt-10 sm:scroll-mt-28 sm:px-6 sm:pb-24 sm:pt-14"
      >
        <div>
          <p className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <span className="h-px w-8 bg-muted-foreground" /> {dict.process.eyebrow}
          </p>
          <h2 className="mt-4 font-display text-2xl leading-tight sm:text-3xl md:text-4xl">
            {dict.process.title}{" "}
            <em className="italic text-primary">{dict.process.titleEmphasis}</em>
          </h2>

          <div className="mt-10 lg:hidden">
            <ol className="relative space-y-6 ps-2">
              <span className="absolute bottom-[32px] start-[39px] top-[64px] w-0.5 bg-primary/25" />
              {dict.process.steps.map((step, index) => {
                const meta = processStepMeta[index];
                return (
                  <li
                    key={step.keyword}
                    className="relative grid grid-cols-[72px_minmax(0,1fr)] items-start gap-4"
                  >
                    <div className="relative z-10 flex flex-col items-center">
                      <span className="mb-2 inline-grid h-6 w-6 place-items-center rounded-full border border-primary/25 bg-background text-[11px] font-semibold text-primary">
                        {index + 1}
                      </span>
                      <span
                        className={`grid h-16 w-16 place-items-center rounded-full border border-white/60 bg-gradient-to-b text-primary-foreground shadow-[0_12px_24px_rgba(72,34,148,0.22)] ${meta.bubbleClass}`}
                      >
                        <meta.icon className="h-6 w-6" />
                      </span>
                    </div>
                    <div className="pt-1">
                      <h3 className="font-display text-2xl leading-none text-foreground">
                        {step.keyword}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {step.desc}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="mt-10 hidden overflow-x-auto pb-3 lg:block">
            <div className="relative min-w-[980px] px-2 lg:min-w-0 lg:px-0">
              <svg
                viewBox="0 0 1000 180"
                preserveAspectRatio="none"
                className="pointer-events-none absolute left-0 right-0 top-3 hidden h-30 w-full lg:block"
                aria-hidden="true"
              >
                <path
                  d="M100 85 C170 85 230 45 300 45 C370 45 430 120 500 120 C570 120 630 45 700 45 C770 45 830 85 900 85"
                  fill="none"
                  stroke="rgba(123, 86, 216, 0.55)"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="100" cy="85" r="6" fill="#7b56d8" />
                <circle cx="300" cy="45" r="6" fill="#7b56d8" />
                <circle cx="500" cy="120" r="6" fill="#7b56d8" />
                <circle cx="700" cy="45" r="6" fill="#7b56d8" />
                <circle cx="900" cy="85" r="6" fill="#7b56d8" />
              </svg>

              <ol className="relative grid grid-cols-5 gap-6 px-1">
                {dict.process.steps.map((step, index) => {
                  const meta = processStepMeta[index];
                  return (
                    <li key={step.keyword} className={`relative text-center ${meta.offsetClass}`}>
                      <span
                        className={`mx-auto grid h-20 w-20 place-items-center rounded-full border border-white/60 bg-gradient-to-b text-primary-foreground shadow-[0_14px_28px_rgba(72,34,148,0.28)] ${meta.bubbleClass}`}
                      >
                        <meta.icon className="h-8 w-8" />
                      </span>
                      <span className="mt-3 inline-grid h-7 w-7 place-items-center rounded-full bg-primary/12 text-xs font-semibold text-primary">
                        {index + 1}
                      </span>
                      <h3 className="mt-4 font-display text-2xl leading-none text-foreground">
                        {step.keyword}
                      </h3>
                      <p className="mx-auto mt-3 max-w-[180px] text-sm leading-relaxed text-muted-foreground">
                        {step.desc}
                      </p>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>

          {/* CTA after process steps */}
          <div className="mt-12 flex flex-col items-center gap-2">
            <a
              href="#contact"
              data-cta-id="services-primary"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/30 transition hover:bg-primary/90"
            >
              {dict.process.cta}
              <span className="grid h-6 w-6 place-items-center rounded-full bg-primary-foreground/20 rtl:rotate-180">
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </a>
            <p className="text-xs text-muted-foreground">{dict.common.responseTime}</p>
          </div>
        </div>
      </section>

      <section id="stories" className="bg-lilac-soft py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-medium text-muted-foreground">{dict.testimonials.eyebrow}</p>
            <h2 className="mt-3 font-display text-2xl leading-tight sm:text-3xl md:text-4xl">
              {dict.testimonials.title}{" "}
              <em className="italic text-primary">{dict.testimonials.titleEmphasis}</em>
              {dict.testimonials.titleSuffix ? ` ${dict.testimonials.titleSuffix}` : ""}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {dict.testimonials.intro}
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {testimonials.map((t, i) => (
              <figure
                key={t.name}
                className={`flex h-full flex-col rounded-2xl bg-card p-6 ring-1 ring-border transition ${i === tIndex ? "shadow-xl ring-primary/30" : ""}`}
              >
                <Quote className="h-6 w-6 text-primary/60" />
                <blockquote
                  dir={testimonialDir(t)}
                  className="mt-4 flex-1 text-sm leading-relaxed text-foreground/90"
                >
                  {t.text}
                </blockquote>
                {t.fullText.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedTestimonial(i);
                      setTestimonialDialogOpen(true);
                    }}
                    className="mt-3 self-start text-sm font-semibold text-primary transition hover:underline"
                  >
                    {dict.common.readMore}
                  </button>
                )}
                <figcaption className="mt-6" dir={testimonialDir(t)}>
                  <div className="text-sm font-semibold">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </figcaption>
              </figure>
            ))}
          </div>

          <Dialog open={testimonialDialogOpen} onOpenChange={setTestimonialDialogOpen}>
            <DialogContent className="max-h-[85vh] max-w-2xl overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="font-display text-xl">
                  {dict.common.testimonialOf} {testimonials[selectedTestimonial].name}
                </DialogTitle>
                <DialogDescription>{testimonials[selectedTestimonial].role}</DialogDescription>
              </DialogHeader>
              <div
                dir={testimonialDir(testimonials[selectedTestimonial])}
                className="space-y-4 text-sm leading-relaxed text-foreground/90"
              >
                {testimonials[selectedTestimonial].fullText.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </DialogContent>
          </Dialog>

          {/* CTA after Proof/Testimonials */}
          <div className="mt-12 flex flex-col items-center gap-2">
            <a
              href="#contact"
              data-cta-id="proof-primary"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/30 transition hover:bg-primary/90"
            >
              {dict.testimonials.cta}
              <span className="grid h-6 w-6 place-items-center rounded-full bg-primary-foreground/20 rtl:rotate-180">
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </a>
            <p className="text-xs text-muted-foreground">{dict.common.responseTime}</p>
          </div>
        </div>
      </section>

      <section ref={videosSectionRef} className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="grid gap-4 lg:grid-cols-[1fr_1.5fr_1fr]" dir="ltr">
          <article className="relative overflow-hidden rounded-2xl">
            <video
              ref={(el) => {
                videoRefs.current[0] = el;
              }}
              src={video1}
              className="aspect-[9/16] w-full object-cover"
              muted
              loop
              playsInline
              controls
              preload="metadata"
            />
          </article>

          <article className="grid gap-4 lg:h-full lg:grid-rows-2">
            <div className="relative overflow-hidden rounded-2xl lg:h-full">
              <video
                ref={(el) => {
                  videoRefs.current[1] = el;
                }}
                src={video2}
                className="aspect-[16/9] w-full object-cover lg:h-full lg:aspect-auto"
                muted
                loop
                playsInline
                controls
                preload="metadata"
              />
            </div>
            <div className="relative overflow-hidden rounded-2xl lg:h-full">
              <video
                ref={(el) => {
                  videoRefs.current[2] = el;
                }}
                src={`${video3}#t=0.2`}
                className="aspect-[16/9] w-full object-cover lg:h-full lg:aspect-auto"
                muted
                loop
                playsInline
                controls
                preload="metadata"
              />
            </div>
          </article>

          <article className="relative overflow-hidden rounded-2xl">
            <video
              ref={(el) => {
                videoRefs.current[3] = el;
              }}
              src={`${video4}#t=1.2`}
              className="aspect-[9/16] w-full object-cover"
              muted
              loop
              playsInline
              controls
              preload="metadata"
            />
          </article>
        </div>
      </section>

      <section id="contact" className="w-full scroll-mt-24 sm:scroll-mt-28">
        <div className="relative w-full overflow-hidden border-y border-border">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 start-0 hidden w-1/2 lg:block bg-[color-mix(in_oklch,var(--primary),black_14%)]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 end-0 hidden w-1/2 lg:block bg-card"
          />

          <div className="relative mx-auto grid max-w-7xl items-start px-4 sm:px-6 lg:grid-cols-2 lg:items-stretch">
            <aside className="relative z-10 flex h-full flex-col -mx-4 bg-[color-mix(in_oklch,var(--primary),black_14%)] px-4 py-10 text-primary-foreground sm:-mx-6 sm:px-6 sm:py-12 lg:mx-0 lg:bg-transparent lg:px-0 lg:py-16 lg:pe-10 xl:pe-14">
              <h2 className="text-3xl font-semibold tracking-tight">{dict.contact.title}</h2>

              <p className="mt-3 max-w-xs text-sm leading-relaxed text-primary-foreground/85">
                {dict.contact.intro}
              </p>

              <div className="mt-10 lg:mt-0 lg:flex lg:flex-1 lg:flex-col lg:justify-center">
                <ul className="space-y-4 text-sm">
                  <li className="flex w-full items-start gap-3">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary-foreground/15">
                      <Phone className="h-4 w-4" />
                    </span>
                    <span>
                      <a
                        href={WHATSAPP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition hover:underline"
                      >
                        {WHATSAPP_DISPLAY}
                      </a>
                      <span className="mt-0.5 block text-xs text-primary-foreground/70">
                        {dict.common.whatsappOnly}
                      </span>
                    </span>
                  </li>

                  <li className="flex w-full items-center gap-3">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary-foreground/15">
                      <Mail className="h-4 w-4" />
                    </span>
                    <a href={CONTACT_MAILTO} className="hover:underline">
                      {CONTACT_EMAIL}
                    </a>
                  </li>

                  <li className="flex w-full items-center gap-3">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary-foreground/15">
                      <Users className="h-4 w-4" />
                    </span>
                    <span>{dict.contact.coachingMode}</span>
                  </li>
                </ul>
              </div>

              <div className="mt-10 flex items-center gap-2 lg:mt-auto">
                {socialLinks.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="grid h-8 w-8 place-items-center rounded-full bg-primary-foreground/15 text-primary-foreground transition hover:bg-primary-foreground/25"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </aside>

            <form
              id="contact-form"
              className="relative z-10 flex h-full flex-col -mx-4 bg-card px-4 py-10 sm:-mx-6 sm:px-6 sm:py-12 lg:mx-0 lg:bg-transparent lg:px-0 lg:py-16 lg:ps-10 xl:ps-14"
              onSubmit={handleContactSubmit}
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="text-xs font-medium text-muted-foreground">
                    {dict.contact.fullName}
                  </span>
                  <input
                    id="nom"
                    type="text"
                    name="nom"
                    required
                    placeholder={dict.contact.fullNamePlaceholder}
                    className="mt-2 h-11 w-full border-b border-input bg-transparent text-sm outline-none transition focus:border-primary"
                  />
                </label>

                <label className="block">
                  <span className="text-xs font-medium text-muted-foreground">
                    {dict.contact.phone}
                  </span>
                  <input
                    id="telephone"
                    type="tel"
                    name="telephone"
                    required
                    placeholder={dict.contact.phonePlaceholder}
                    className="mt-2 h-11 w-full border-b border-input bg-transparent text-sm outline-none transition focus:border-primary"
                  />
                </label>
              </div>

              <label className="mt-5 block">
                <span className="text-xs font-medium text-muted-foreground">
                  {dict.contact.email}
                </span>
                <input
                  id="email"
                  type="email"
                  name="email"
                  required
                  placeholder={dict.contact.emailPlaceholder}
                  className="mt-2 h-11 w-full border-b border-input bg-transparent text-sm outline-none transition focus:border-primary"
                />
              </label>

              <label className="mt-5 block">
                <span className="text-xs font-medium text-muted-foreground">
                  {dict.contact.message}
                </span>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder={dict.contact.messagePlaceholder}
                  className="mt-2 w-full resize-none border-b border-input bg-transparent text-sm outline-none transition focus:border-primary"
                />
              </label>

              <div className="mt-8 flex flex-col items-center gap-2 lg:mt-auto lg:items-end">
                <button
                  type="submit"
                  data-cta-id="contact-form-submit"
                  disabled={contactFormStatus === "loading"}
                  className="mt-3 inline-flex h-12 min-w-48 items-center justify-center rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/30 transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {contactFormStatus === "loading" ? dict.common.sending : dict.common.send}
                </button>
                {contactFormStatus === "success" && (
                  <p className="text-center text-sm font-medium text-primary lg:text-end">
                    {dict.common.formSuccess}
                  </p>
                )}
                {contactFormStatus === "error" && (
                  <p className="text-center text-sm font-medium text-destructive lg:text-end">
                    {contactFormError || dict.common.formError}
                  </p>
                )}
                <p className="text-xs text-muted-foreground">{dict.common.responseTime}</p>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Mobile sticky CTA bar — fixed bottom bar on all mobile viewports */}
      <div
        data-sticky-mobile-cta
        className="fixed bottom-0 inset-x-0 z-50 border-t border-border bg-background/95 backdrop-blur-md px-4 py-3 lg:hidden"
      >
        <a
          href="#contact"
          data-cta-id="sticky-mobile-cta"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-semibold text-primary-foreground transition active:bg-primary/90"
        >
          {dict.mobileCta.label}
          <ArrowRight className="h-4 w-4 rtl:rotate-180" />
        </a>
        <p className="mt-1 text-center text-xs text-muted-foreground">{dict.common.responseTime}</p>
      </div>

      <footer
        id="footer"
        className="mx-auto max-w-7xl px-4 py-16 pb-28 sm:px-6 sm:py-20 sm:pb-20 lg:pb-20"
      >
        <div className="grid gap-6 border-b border-border pb-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium text-foreground">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover:text-primary">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={CONTACT_MAILTO}
            className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary"
          >
            <Mail className="h-4 w-4" /> {CONTACT_EMAIL}
          </a>
        </div>

        <div className="mt-10 overflow-hidden">
          <p className="font-display leading-none tracking-tight text-foreground/90 text-[16vw] sm:text-[13vw] lg:text-[130px]">
            Assmaa <em className="italic text-muted-foreground/50">Hachmi</em>
          </p>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:items-center">
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-muted-foreground">
            <a
              href={localizedPath(locale, "/mentions-legales")}
              className="transition hover:text-primary"
            >
              {dict.footer.legal}
            </a>
            <a
              href={localizedPath(locale, "/conditions-generales")}
              className="transition hover:text-primary"
            >
              {dict.footer.terms}
            </a>
            <a
              href={localizedPath(locale, "/politique-confidentialite")}
              className="transition hover:text-primary"
            >
              {dict.footer.privacy}
            </a>
            <span>{dict.common.allRightsReserved}</span>
          </div>
          <div className="flex items-center gap-3 sm:ml-auto">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-9 w-9 place-items-center rounded-full bg-card text-foreground ring-1 ring-border transition hover:bg-primary hover:text-primary-foreground"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
