import type { Metadata } from "next";
import Image from "next/image";
import { Star } from "lucide-react";
import { ButtonLink } from "@/components/button-link";
import { MotionSection } from "@/components/motion-section";
import { PageHero } from "@/components/page-hero";
import { testimonials } from "@/lib/site";

export const metadata: Metadata = {
  title: "Success Stories",
  description:
    "Adaptive training testimonials and recovery stories for people with disabilities, injuries, and mobility limitations.",
};

export default function SuccessStoriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Success Stories"
        title="Progress is measured in strength, confidence, independence, and quality of life."
        text="These sample stories show the kind of recovery and fitness outcomes Potential of Human is designed to support. Replace with real client testimonials and approved photos."
        cta="Create Your Story"
        ctaHref="/contact"
      />
      <MotionSection className="section-shell">
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <article key={testimonial.name} className="overflow-hidden rounded-lg border border-navy/10 bg-white shadow-[0_18px_60px_rgba(9,24,46,0.06)]">
              <div className="relative isolate h-56 bg-soft">
                <Image
                  src={[
                    "https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=900&q=85",
                    "https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=900&q=85",
                    "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=85",
                  ][index]}
                  alt="Before and after transformation placeholder"
                  fill
                  className="z-0 object-cover"
                />
                <div className="absolute left-4 top-4 z-10 rounded-full bg-navy px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-white">
                  Before / After Placeholder
                </div>
              </div>
              <div className="p-7">
                <div className="flex gap-1" aria-label={`${testimonial.rating} star rating`}>
                  {Array.from({ length: testimonial.rating }).map((_, starIndex) => (
                    <Star key={starIndex} className="fill-gold text-gold" size={18} />
                  ))}
                </div>
                <h2 className="mt-5 text-2xl font-black text-navy">{testimonial.goal}</h2>
                <p className="mt-4 leading-8 text-slate">&ldquo;{testimonial.quote}&rdquo;</p>
                <p className="mt-5 font-black text-navy">{testimonial.name}</p>
              </div>
            </article>
          ))}
        </div>
      </MotionSection>

      <MotionSection className="bg-soft">
        <div className="section-shell">
          <div className="grid gap-6 lg:grid-cols-3">
            {[
              ["Starting point", "Limited mobility, low confidence, inconsistent routines, and uncertainty about which exercises were safe."],
              ["Coaching plan", "Adaptive strength sessions, mobility progressions, recovery-focused check-ins, and form feedback."],
              ["Outcome", "Better strength, improved daily movement, more stamina, and a clearer belief in what was possible."],
            ].map(([title, text]) => (
              <div key={title} className="rounded-lg bg-white p-7">
                <h2 className="text-2xl font-black text-navy">{title}</h2>
                <p className="mt-4 leading-8 text-slate">{text}</p>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <ButtonLink href="/contact" variant="light">
              Book a Free Consultation
            </ButtonLink>
          </div>
        </div>
      </MotionSection>
    </>
  );
}
