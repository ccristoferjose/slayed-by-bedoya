"use client";

import { site } from "./site";

/** GA4 event names used across the site. Keep this list in sync with the CTAs. */
export type AnalyticsEvent =
  | "whatsapp_hero_click"
  | "whatsapp_service_click"
  | "whatsapp_bridal_click"
  | "whatsapp_professional_click"
  | "whatsapp_floating_click"
  | "whatsapp_footer_click"
  | "whatsapp_nav_click"
  | "instagram_click"
  | "portfolio_interaction";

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
