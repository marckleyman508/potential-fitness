import Link from "next/link";
import { Camera, Mail, Network, Phone, Share2 } from "lucide-react";
import { navItems, siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-[1.2fr_0.8fr_0.8fr] lg:px-8">
        <div>
          <Link href="/" className="inline-flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-full border border-gold/50 bg-white/8 text-base font-black text-gold">
              PH
            </span>
            <span className="text-lg font-black tracking-[0.14em]">{siteConfig.name}</span>
          </Link>
          <p className="mt-5 max-w-md text-base leading-8 text-silver">
            Online adaptive personal training for people with disabilities, injuries, and mobility
            limitations who want to recover, build strength, and get in better shape.
          </p>
          <div className="mt-6 flex gap-3">
            <a className="social-button" href={siteConfig.instagramUrl} aria-label="Instagram">
              <Camera size={18} />
            </a>
            <a className="social-button" href={siteConfig.facebookUrl} aria-label="Facebook">
              <Share2 size={18} />
            </a>
            <a className="social-button" href={siteConfig.linkedinUrl} aria-label="LinkedIn">
              <Network size={18} />
            </a>
          </div>
        </div>

        <div>
          <h2 className="text-sm font-black uppercase tracking-[0.2em] text-gold">Explore</h2>
          <div className="mt-5 grid gap-3">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="text-silver transition hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-sm font-black uppercase tracking-[0.2em] text-gold">Contact</h2>
          <div className="mt-5 grid gap-4 text-silver">
            <a className="inline-flex items-center gap-3 hover:text-white" href={`mailto:${siteConfig.email}`}>
              <Mail size={18} /> {siteConfig.email}
            </a>
            <a className="inline-flex items-center gap-3 hover:text-white" href={`tel:${siteConfig.phone}`}>
              <Phone size={18} /> {siteConfig.phone}
            </a>
            <p className="text-sm leading-7">
              Google Analytics, Stripe checkout, client portal, and calendar booking placeholders are
              prepared for production integration.
            </p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-5 text-center text-sm text-silver">
        © {new Date().getFullYear()} Potential of Human. All rights reserved.
      </div>
    </footer>
  );
}
