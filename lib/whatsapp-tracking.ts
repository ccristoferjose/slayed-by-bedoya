/**
 * Vocabulary for the `whatsapp_click` analytics event.
 *
 * Kept free of "use client" so server components can call `serviceTypeFor`
 * and pass the result to <WhatsAppButton> as a plain string.
 *
 * Both parameters are closed lists on purpose: nothing derived from the
 * WhatsApp URL, the phone number, or the pre-filled message can reach GA4.
 */

/** Which service the click was about. Anything outside the four headline services is `general`. */
export type ServiceType = "bridal" | "soft_glam" | "full_glam" | "quinceanera" | "general";

/**
 * Where on the page the CTA sits. Omitted for site-wide or one-off CTAs
 * (navbar, floating button, contact/about/portfolio pages, generic banners).
 *
 * - `hero`          first-screen CTA of a page
 * - `service_card`  CTA inside a per-service card, row, or homepage service section
 * - `service_page`  CTA in the body of a page dedicated to one service or offering
 * - `footer`        site footer
 */
export type CtaLocation = "hero" | "service_card" | "service_page" | "footer";

const serviceTypeBySlug: Record<string, ServiceType> = {
  bridal: "bridal",
  "soft-glam": "soft_glam",
  "full-glam": "full_glam",
  quinceanera: "quinceanera",
};

/** Maps a service slug from `lib/services.ts` to its analytics `service_type`. */
export function serviceTypeFor(slug: string): ServiceType {
  return serviceTypeBySlug[slug] ?? "general";
}
