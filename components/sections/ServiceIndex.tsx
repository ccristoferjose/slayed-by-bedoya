import Link from "next/link";
import { featuredServices } from "@/lib/services";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";

/**
 * A short index of the headline services, placed straight after the hero so a
 * visitor can see what is offered — and jump to it — without scrolling past
 * the whole portfolio first.
 *
 * Rows are plain fragment links to the matching <ServicePreview> further down
 * the homepage (`#service-<slug>`), not next/link: the browser's own fragment
 * navigation works without JavaScript, honours `scroll-margin-top` under the
 * fixed navbar, and moves the keyboard's starting point to the target so the
 * next Tab reaches that service's WhatsApp CTA. They are navigation only and
 * emit no analytics.
 *
 * Deliberately not wrapped in <Reveal>: it is navigation and must be there the
 * moment the visitor scrolls past the hero. While it is on screen the floating
 * WhatsApp button stands aside (`data-hide-floating-whatsapp`), since it would
 * otherwise sit directly over the right-aligned "View" labels.
 */
export function ServiceIndex() {
  return (
    <section
      aria-labelledby="home-services"
      data-hide-floating-whatsapp=""
      className="py-10 lg:py-20"
    >
      <Container size="wide">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-3">
            <SectionLabel as="h2">
              <span id="home-services">Services</span>
            </SectionLabel>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-taupe">
              See the work for each service, then ask about your date on
              WhatsApp — the message is ready to edit.
            </p>
          </div>

          <ul className="border-t border-ink/10 lg:col-span-6 lg:col-start-4">
            {featuredServices.map((service) => (
              <li key={service.slug} className="border-b border-ink/10">
                <a
                  href={`#service-${service.slug}`}
                  className="group flex min-h-12 items-baseline justify-between gap-6 py-4"
                >
                  <span className="font-display text-xl font-light transition-colors group-hover:text-burgundy lg:text-2xl">
                    {service.name}
                  </span>
                  <span className="label shrink-0 transition-colors group-hover:text-burgundy">
                    View
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="lg:col-span-3 lg:col-start-10 lg:text-right">
            <Link href="/services" className="link-rule">
              View All Services
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
