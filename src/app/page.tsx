import Image from "next/image";
import { ArrowRight, CheckCircle2, Quote, Star } from "lucide-react";
import { ButtonLink } from "@/components/button-link";
import { ContactForm } from "@/components/contact-form";
import { MotionSection } from "@/components/motion-section";
import { audiences, featureCards, services, siteConfig, testimonials } from "@/lib/site";

export default function Home() {
  return (
    <>
      <section className="relative isolate min-h-[calc(100svh-76px)] overflow-hidden bg-navy text-white">
        <Image
          src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=2200&q=85"
          alt="Strength training in a gym setting"
          fill
          priority
          className="z-0 object-cover"
        />
        <div className="image-overlay absolute inset-0 z-10" />
        <div className="relative z-20 mx-auto flex min-h-[calc(100svh-76px)] max-w-7xl items-center px-5 py-20 lg:px-8">
          <div className="max-w-3xl">
            <p className="eyebrow text-gold">{siteConfig.name}</p>
            <h1 className="mt-6 text-5xl font-black leading-[1.04] md:text-7xl">
              Adaptive Training for Recovery, Strength, and Confidence.
            </h1>
            <p className="mt-6 max-w-2xl text-xl font-semibold leading-9 text-white md:text-2xl">
              Online personal training for people with disabilities, injuries, and mobility challenges.
            </p>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-silver">
              Build strength, improve movement, support recovery, and get in better shape with
              coaching adapted to your body, your condition, and your starting point.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <ButtonLink href="/contact">Book a Free Consultation</ButtonLink>
              <ButtonLink href="/services" variant="secondary">
                Start Your Journey
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <MotionSection className="section-shell">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="eyebrow text-gold">Why Potential of Human</p>
            <h2 className="mt-4 text-4xl font-black leading-tight text-navy md:text-5xl">
              Training designed for disability, recovery, and real-life function.
            </h2>
          </div>
          <p className="text-lg leading-9 text-slate">
            Founded by Marc Kleyman, Potential of Human helps people with disabilities,
            injuries, special needs, and mobility limitations get stronger, move better, and
            feel more capable in everyday life.
          </p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {featureCards.map((card) => (
            <article key={card.title} className="rounded-lg border border-navy/10 bg-white p-7 shadow-[0_18px_60px_rgba(9,24,46,0.06)]">
              <card.icon className="text-gold" size={30} />
              <h3 className="mt-5 text-xl font-black text-navy">{card.title}</h3>
              <p className="mt-3 leading-7 text-slate">{card.text}</p>
            </article>
          ))}
        </div>
      </MotionSection>

      <MotionSection className="bg-navy text-white">
        <div className="section-shell grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <p className="eyebrow text-gold">Every Human Has Potential</p>
            <h2 className="mt-4 text-4xl font-black leading-tight md:text-5xl">
              Your program should fit your body, not the other way around.
            </h2>
            <p className="mt-6 text-lg leading-9 text-silver">
              At Potential of Human, we believe adaptive training is about possibilities. Every
              individual deserves the opportunity to recover, become stronger, improve health,
              and build confidence regardless of disability, injury history, or starting point.
              Our coaching meets you where you are and helps you move toward what is possible.
            </p>
          </div>
          <div className="relative isolate min-h-96 overflow-hidden rounded-lg bg-ink">
            <Image
              src="https://images.unsplash.com/photo-1571019613914-85f342c6a11e?auto=format&fit=crop&w=1400&q=85"
              alt="Coach supporting a client through strength training"
              fill
              className="z-0 object-cover"
            />
          </div>
        </div>
      </MotionSection>

      <MotionSection className="section-shell">
        <div className="max-w-3xl">
          <p className="eyebrow text-gold">Who We Help</p>
          <h2 className="mt-4 text-4xl font-black text-navy md:text-5xl">
            Built for every ability and every starting point.
          </h2>
        </div>
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {audiences.map((audience) => (
            <div key={audience} className="flex items-center gap-3 rounded-lg border border-navy/10 bg-white p-4 text-navy">
              <CheckCircle2 className="shrink-0 text-gold" size={20} />
              <span className="font-bold">{audience}</span>
            </div>
          ))}
        </div>
      </MotionSection>

      <MotionSection className="bg-soft">
        <div className="section-shell">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow text-gold">Services Overview</p>
              <h2 className="mt-4 text-4xl font-black text-navy md:text-5xl">
                Coaching options for recovery, mobility, and better fitness.
              </h2>
            </div>
            <ButtonLink href="/services" variant="light">
              View All Services
            </ButtonLink>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {services.slice(0, 4).map((service) => (
              <article key={service.title} className="rounded-lg bg-white p-6 shadow-[0_18px_60px_rgba(9,24,46,0.06)]">
                <service.icon className="text-gold" size={30} />
                <h3 className="mt-5 text-xl font-black text-navy">{service.title}</h3>
                <p className="mt-3 leading-7 text-slate">{service.description}</p>
                <ButtonLink href="/contact" variant="light" className="mt-6 min-h-10 px-4 text-xs">
                  Get Started
                </ButtonLink>
              </article>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="section-shell">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div className="relative isolate min-h-[28rem] overflow-hidden rounded-lg bg-navy">
            <Image
              src="https://images.unsplash.com/photo-1549476464-37392f717541?auto=format&fit=crop&w=1400&q=85"
              alt="Personal trainer coaching accessible strength training"
              fill
              className="z-0 object-cover"
            />
          </div>
          <div>
            <p className="eyebrow text-gold">Meet Marc Kleyman</p>
            <h2 className="mt-4 text-4xl font-black text-navy md:text-5xl">
              Adaptive personal training built around safety, dignity, and progress.
            </h2>
            <p className="mt-6 text-lg leading-9 text-slate">
              Marc brings strength training, mobility, functional fitness, and adaptive coaching
              experience to help clients recover, rebuild, and improve their quality of life.
            </p>
            <ButtonLink href="/about" variant="light" className="mt-8">
              Learn About Marc <ArrowRight className="ml-2" size={17} />
            </ButtonLink>
          </div>
        </div>
      </MotionSection>

      <MotionSection className="bg-navy text-white">
        <div className="section-shell">
          <div className="max-w-3xl">
            <p className="eyebrow text-gold">Client Success Stories</p>
            <h2 className="mt-4 text-4xl font-black md:text-5xl">
              Stronger movement. More confidence. Better daily life.
            </h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <article key={testimonial.name} className="rounded-lg border border-white/10 bg-white/8 p-7">
                <Quote className="text-gold" size={30} />
                <div className="mt-5 flex gap-1" aria-label={`${testimonial.rating} star rating`}>
                  {Array.from({ length: testimonial.rating }).map((_, index) => (
                    <Star key={index} className="fill-gold text-gold" size={18} />
                  ))}
                </div>
                <p className="mt-5 leading-8 text-silver">&ldquo;{testimonial.quote}&rdquo;</p>
                <h3 className="mt-5 font-black text-white">{testimonial.name}</h3>
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-gold">
                  {testimonial.goal}
                </p>
              </article>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="section-shell" id="contact">
        <div className="mb-10 max-w-3xl">
          <p className="eyebrow text-gold">Contact</p>
          <h2 className="mt-4 text-4xl font-black text-navy md:text-5xl">
            Start with a free consultation.
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate">
            Tell us where you are starting, what you want to improve, and what support you need.
          </p>
        </div>
        <ContactForm />
      </MotionSection>
    </>
  );
}
