"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { createWhatsAppUrl, whatsappMessages } from "@/lib/whatsapp";
import { whatsAppClickHandlers } from "@/lib/analytics";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

/**
 * Fades in once the visitor has scrolled past the opening screen, so it never
 * sits on top of a hero's own CTA. On pages too short to scroll that far it
 * appears immediately — otherwise it would never appear at all.
 * No pulse, no bounce; it just waits there.
 *
 * It also stands aside while any element marked `data-hide-floating-whatsapp`
 * is on screen (the homepage service index), where it would otherwise cover
 * the links the visitor is choosing between.
 */
export function FloatingWhatsApp() {
  const pathname = usePathname();
  const [pastThreshold, setPastThreshold] = useState(false);
  const [standAside, setStandAside] = useState(false);
  const visible = pastThreshold && !standAside;

  useEffect(() => {
    const update = () => {
      const threshold = window.innerHeight * 0.8;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setPastThreshold(window.scrollY > threshold || scrollable < threshold);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  // Re-run per route: this component lives in the root layout and survives
  // client-side navigation, so the marked elements change underneath it.
  useEffect(() => {
    const targets = document.querySelectorAll("[data-hide-floating-whatsapp]");
    if (targets.length === 0 || typeof IntersectionObserver === "undefined") return;

    const onScreen = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) onScreen.add(entry.target);
        else onScreen.delete(entry.target);
      }
      setStandAside(onScreen.size > 0);
    });
    targets.forEach((target) => observer.observe(target));
    return () => {
      observer.disconnect();
      // Leaving the route: its marked elements are gone, so stop standing aside.
      setStandAside(false);
    };
  }, [pathname]);

  return (
    <a
      href={createWhatsAppUrl(whatsappMessages.general)}
      target="_blank"
      rel="noopener noreferrer"
      {...whatsAppClickHandlers("general")}
      aria-label="Message Slayed by Bedoya on WhatsApp — opens in a new tab"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className={`fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 inline-flex min-h-12 items-center gap-2.5 bg-ink px-4 py-3.5 text-ivory shadow-[0_2px_20px_rgba(23,18,14,0.18)] transition-all duration-500 hover:bg-burgundy sm:right-6 sm:bottom-6 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <WhatsAppIcon className="h-[1.125rem] w-[1.125rem]" />
      <span className="text-[0.6875rem] font-medium tracking-[0.18em] uppercase">WhatsApp</span>
    </a>
  );
}
