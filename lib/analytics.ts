"use client";

import type { MouseEvent } from "react";
import { site } from "./site";
import type { CtaLocation, ServiceType } from "./whatsapp-tracking";

/** Analytics event names used across the site. */
export type AnalyticsEvent = "whatsapp_click" | "instagram_click" | "portfolio_interaction";

type AnalyticsWindow = Window & {
  dataLayer?: Record<string, unknown>[];
  gtag?: (command: "event", name: string, params?: Record<string, unknown>) => void;
};

/**
 * Sends an analytics event. With Google Tag Manager configured, the event is
 * pushed to the dataLayer as a custom event for the container to forward to
 * GA4; otherwise it goes straight to gtag.js. No-ops silently when neither is
 * configured, so CTAs behave identically with or without analytics.
 */
export function trackEvent(event: AnalyticsEvent, params?: Record<string, unknown>): void {
  if (typeof window === "undefined") return;
  const w = window as AnalyticsWindow;

  if (site.gtmId) {
    w.dataLayer = w.dataLayer || [];
    w.dataLayer.push({ event, ...params });
    return;
  }

  if (!site.gaId) return;
  if (typeof w.gtag !== "function") return;
  w.gtag("event", event, params);
}

/**
 * A second activation of the same CTA within this window is treated as the
 * same intent (a double-click opens two tabs but is still one enquiry).
 */
const REPEAT_WINDOW_MS = 800;
let lastClick: { key: string; at: number } | null = null;

/** Records one `whatsapp_click`. Parameters are closed lists — never URLs or message text. */
export function trackWhatsAppClick(serviceType: ServiceType, ctaLocation?: CtaLocation): void {
  const key = `${serviceType}|${ctaLocation ?? ""}`;
  const now = Date.now();
  if (lastClick && lastClick.key === key && now - lastClick.at < REPEAT_WINDOW_MS) return;
  lastClick = { key, at: now };

  trackEvent("whatsapp_click", {
    service_type: serviceType,
    // Always present, even when undefined: GTM's data model keeps keys from
    // earlier pushes, so omitting it would let a previous click's value leak in.
    cta_location: ctaLocation,
  });
}

/**
 * Click handlers for a WhatsApp link. `onClick` covers mouse, touch, keyboard
 * (Enter), and Ctrl/Cmd-click; `onAuxClick` adds middle-click, which opens the
 * link in a new tab without firing `click`. Right-click is not counted.
 */
export function whatsAppClickHandlers(serviceType: ServiceType, ctaLocation?: CtaLocation) {
  return {
    onClick: () => trackWhatsAppClick(serviceType, ctaLocation),
    onAuxClick: (e: MouseEvent<HTMLAnchorElement>) => {
      if (e.button === 1) trackWhatsAppClick(serviceType, ctaLocation);
    },
  };
}
