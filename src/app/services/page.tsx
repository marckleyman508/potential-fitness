import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { ButtonLink } from "@/components/button-link";
import { MotionSection } from "@/components/motion-section";
import { PageHero } from "@/components/page-hero";
import { services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Adaptive training services for people with disabilities, injuries, mobility limitations, and special needs who want to recover, build strength, and get in better shape.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Adaptive coaching for recovery, strength, mobility, and better health."
        text="Choose the support that fits your body and goals. Every service can be adapted to disability, mobility level, equipment, injury history, schedule, and recovery needs."
        cta="Start Your Journey"
        ctaHref="/contact"
      />
      <MotionSection className="section-shell">
        <div className="grid gap-6 md:grid-cols-2">
          {services.map((service) => (
            <article key={service.title} className="rounded-lg border border-navy/10 bg-white p-7 shadow-[0_18px_60px_rgba(9,24,46,0.06)]">
              <div className="flex items-start gap-4">
                <div className="grid size-13 shrink-0 place-items-center rounded-full bg-gold/12 text-gold">
                  <service.icon size={30} />
                </div>
                <div>
                  <h2 className="text-2xl font-black text-navy">{service.title}</h2>
                  <p className="mt-3 leading-8 text-slate">{service.description}</p>
                </div>
              </div>
              <div className="mt-6 grid gap-3">
                {service.benefits.map((benefit) => (
                  <div key={benefit} className="flex items-center gap-3 text-navy">
                    <CheckCircle2 className="shrink-0 text-gold" size={20} />
                    <span className="font-semibold">{benefit}</span>
                  </div>
                ))}
              </div>
              <div className="mt-7 flex flex-col gap-4 border-t border-navy/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="font-black text-navy">{service.price}</p>
                <ButtonLink href="/contact" variant="light" className="min-h-10 px-4 text-xs">
                  Request Plan
                </ButtonLink>
              </div>
            </article>
          ))}
        </div>
      </MotionSection>
    </>
  );
}
