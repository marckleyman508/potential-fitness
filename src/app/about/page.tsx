import type { Metadata } from "next";
import Image from "next/image";
import { Award, Dumbbell, HeartHandshake, ShieldCheck } from "lucide-react";
import { ButtonLink } from "@/components/button-link";
import { MotionSection } from "@/components/motion-section";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "About Marc Kleyman",
  description:
    "Learn about Marc Kleyman, founder of Potential of Human and adaptive personal trainer for people with disabilities, injuries, and mobility limitations.",
};

const credentials = [
  {
    title: "Adaptive training focus",
    text: "Coaching built for disability, injury recovery, special needs, mobility limitations, and safe progress.",
    icon: Award,
  },
  {
    title: "Adaptive personal trainer",
    text: "Programs modified around each client's body, diagnosis, equipment, energy, and day-to-day needs.",
    icon: HeartHandshake,
  },
  {
    title: "Recovery strength and mobility coach",
    text: "Programming that blends functional strength, joint control, balance, stamina, and quality movement.",
    icon: Dumbbell,
  },
  {
    title: "Client-centered approach",
    text: "Every client deserves direct communication, respectful coaching, and a plan that fits their life.",
    icon: ShieldCheck,
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="Meet Marc Kleyman."
        text="Founder of Potential of Human, Marc helps people with disabilities, injuries, special needs, and mobility challenges recover, build strength, and improve their quality of life."
        cta="Book a Free Consultation"
        ctaHref="/contact"
      />

      <MotionSection className="section-shell">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="relative isolate min-h-[30rem] overflow-hidden rounded-lg bg-navy">
            <Image
              src="https://images.unsplash.com/photo-1594737625785-a6cbdabd333c?auto=format&fit=crop&w=1400&q=85"
              alt="Professional trainer portrait placeholder"
              fill
              className="z-0 object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 z-10 bg-navy/84 p-5 text-white backdrop-blur">
              <p className="eyebrow text-gold">Headshot Placeholder</p>
              <p className="mt-2 text-sm text-silver">
                Replace with Marc Kleyman&apos;s professional headshot.
              </p>
            </div>
          </div>
          <div>
            <p className="eyebrow text-gold">Founder Bio</p>
            <h2 className="mt-4 text-4xl font-black leading-tight text-navy md:text-5xl">
              Adaptive coaching with a human-first standard.
            </h2>
            <div className="mt-6 grid gap-5 text-lg leading-9 text-slate">
              <p>
                Marc Kleyman founded Potential of Human to make personal training more accessible
                for people with disabilities, special needs, injuries, neurological conditions, and
                mobility limitations. His coaching style is structured, practical, respectful, and
                deeply individualized.
              </p>
              <p>
                The mission is simple: help every client recover where possible, become stronger,
                improve mobility and stamina, and feel more confident while respecting their body,
                history, diagnosis, goals, and starting point.
              </p>
            </div>
            <ButtonLink href="/services" variant="light" className="mt-8">
              Explore Coaching
            </ButtonLink>
          </div>
        </div>
      </MotionSection>

      <MotionSection className="bg-soft">
        <div className="section-shell">
          <div className="max-w-3xl">
            <p className="eyebrow text-gold">Mission Statement</p>
            <h2 className="mt-4 text-4xl font-black text-navy md:text-5xl">
              Help people with disabilities and mobility challenges become stronger, healthier, and more independent.
            </h2>
            <p className="mt-6 text-lg leading-9 text-slate">
              Potential of Human exists to remove barriers from fitness, create adaptive pathways
              to progress, and give each client a clear, respectful plan for recovery, better
              movement, and better quality of life.
            </p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {credentials.map((item) => (
              <article key={item.title} className="rounded-lg bg-white p-6 shadow-[0_18px_60px_rgba(9,24,46,0.06)]">
                <item.icon className="text-gold" size={30} />
                <h3 className="mt-5 text-xl font-black text-navy">{item.title}</h3>
                <p className="mt-3 leading-7 text-slate">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </MotionSection>
    </>
  );
}
