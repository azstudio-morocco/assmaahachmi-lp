import { useLayoutEffect, useRef } from "react";
import oncfLogo from "@/assets/ONCF-logo.svg";
import alOmraneLogo from "@/assets/AlOmrane-logo.svg";
import sgciLogo from "@/assets/SGCI-logo.png";
import sgLogo from "@/assets/SG-logo.svg";
import cgiLogo from "@/assets/CGI_logo.svg";
import colasLogo from "@/assets/Colas-logo.svg";
import hyundaiLogo from "@/assets/hyundai-logo.png";
import goodyearLogo from "@/assets/goodyear-logo.svg";
import encgCasablancaLogo from "@/assets/ENCGCasablanca-logo.svg";
import cadiAyyadLogo from "@/assets/CadiAyyad-logo.svg";
import festivalLysLogo from "@/assets/Festival-Lys.webp";
import kfcLogo from "@/assets/KFC_logo.svg";
import mcDonaldLogo from "@/assets/McDonald-logo.svg";

const partners = [
  { name: "ONCF", logo: oncfLogo, className: "partner-logo--oncf" },
  { name: "Al Omrane", logo: alOmraneLogo, className: "partner-logo--alomrane" },
  { name: "SGCI", logo: sgciLogo, className: "partner-logo--sgci" },
  { name: "SG", logo: sgLogo, className: "partner-logo--sg" },
  { name: "CGI", logo: cgiLogo, className: "partner-logo--cgi" },
  { name: "Colas", logo: colasLogo, className: "partner-logo--colas" },
  { name: "Hyundai", logo: hyundaiLogo, className: "partner-logo--hyundai" },
  { name: "Goodyear", logo: goodyearLogo, className: "partner-logo--goodyear" },
  {
    name: "ENCG Casablanca",
    logo: encgCasablancaLogo,
    className: "partner-logo--encg",
    itemClassName: "partner-logo-item--encg",
  },
  { name: "Cadi Ayyad", logo: cadiAyyadLogo, className: "partner-logo--cadi" },
  { name: "Festival Lys", logo: festivalLysLogo, className: "partner-logo--festival" },
  { name: "KFC", logo: kfcLogo, className: "partner-logo--kfc" },
  { name: "McDonald", logo: mcDonaldLogo, className: "partner-logo--mcdonald" },
] as const;

function updateMarqueeDistance(track: HTMLDivElement) {
  const styles = getComputedStyle(track);
  const gap = Number.parseFloat(styles.columnGap || styles.gap) || 0;
  const distance = track.scrollWidth / 2 + gap / 2;
  track.style.setProperty("--marquee-end", `${-distance}px`);
}

/** Logo strip — always LTR; identical on /fr and /ar regardless of page direction. */
export function PartnerMarquee() {
  const trackRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const sync = () => updateMarqueeDistance(track);
    sync();

    const observer = new ResizeObserver(sync);
    observer.observe(track);
    window.addEventListener("resize", sync);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", sync);
    };
  }, []);

  return (
    <div className="partner-marquee-island mt-8 px-4 sm:px-6" dir="ltr" lang="fr">
      <div className="partner-marquee partner-marquee-viewport">
        <div ref={trackRef} className="partner-marquee-track" dir="ltr">
          {[...partners, ...partners].map((partner, index) => {
            const isClone = index >= partners.length;
            return (
              <div
                key={`${partner.name}-${index}`}
                className={`partner-logo-item ${"itemClassName" in partner ? partner.itemClassName : ""}`}
                aria-hidden={isClone}
              >
                <img
                  src={partner.logo}
                  alt={isClone ? "" : partner.name}
                  loading="lazy"
                  draggable={false}
                  className={`partner-logo ${partner.className ?? ""}`}
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
