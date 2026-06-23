import type { Metadata } from "next";
import { Camera, Mail, Network, Phone, Share2 } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { MotionSection } from "@/components/motion-section";
import { PageHero } from "@/components/page-hero";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Potential of Human to book a free consultation for adaptive training, disability fitness coaching, injury recovery support, mobility work, and strength training.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Book a free consultation for adaptive training."
        text="Share your disability, injury history, mobility needs, goals, and starting point. Potential of Human will help you map the next safe step."
      />
      <MotionSection className="section-shell">
        <ContactForm />
      </MotionSection>
      <MotionSection className="bg-soft">
        <div className="section-shell grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          <a className="rounded-lg bg-white p-6 text-navy shadow-[0_18px_60px_rgba(9,24,46,0.06)] transition hover:-translate-y-1" href={`mailto:${siteConfig.email}`}>
            <Mail className="text-gold" size={28} />
            <h2 className="mt-4 text-xl font-black">Email</h2>
            <p className="mt-2 text-slate">{siteConfig.email}</p>
          </a>
          <a className="rounded-lg bg-white p-6 text-navy shadow-[0_18px_60px_rgba(9,24,46,0.06)] transition hover:-translate-y-1" href={`tel:${siteConfig.phone}`}>
            <Phone className="text-gold" size={28} />
            <h2 className="mt-4 text-xl font-black">Phone</h2>
            <p className="mt-2 text-slate">{siteConfig.phone}</p>
          </a>
          <a className="rounded-lg bg-white p-6 text-navy shadow-[0_18px_60px_rgba(9,24,46,0.06)] transition hover:-translate-y-1" href={siteConfig.instagramUrl}>
            <Camera className="text-gold" size={28} />
            <h2 className="mt-4 text-xl font-black">Instagram</h2>
            <p className="mt-2 text-slate">Social media placeholder</p>
          </a>
          <div className="rounded-lg bg-white p-6 text-navy shadow-[0_18px_60px_rgba(9,24,46,0.06)]">
            <div className="flex gap-3 text-gold">
              <Share2 size={28} />
              <Network size={28} />
            </div>
            <h2 className="mt-4 text-xl font-black">Social Links</h2>
            <p className="mt-2 text-slate">Facebook and LinkedIn placeholders are ready in the footer.</p>
          </div>
        </div>
      </MotionSection>
    </>
  );
}
