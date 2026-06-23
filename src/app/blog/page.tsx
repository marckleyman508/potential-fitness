import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/button-link";
import { MotionSection } from "@/components/motion-section";
import { PageHero } from "@/components/page-hero";
import { blogPosts } from "@/lib/site";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Adaptive training articles, disability fitness guidance, mobility resources, nutrition tips, recovery support, and wellness education.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Adaptive training, recovery, mobility, and wellness resources."
        text="Education for people with disabilities, injuries, and mobility limitations who want to move better, build strength, and get in better shape."
      />
      <MotionSection className="section-shell">
        <div className="grid gap-6 md:grid-cols-2">
          {blogPosts.map((post) => (
            <article key={post.title} className="rounded-lg border border-navy/10 bg-white p-7 shadow-[0_18px_60px_rgba(9,24,46,0.06)]">
              <p className="eyebrow text-gold">{post.category}</p>
              <h2 className="mt-4 text-2xl font-black leading-tight text-navy">{post.title}</h2>
              <p className="mt-3 text-sm font-semibold uppercase tracking-[0.14em] text-slate">
                {post.date}
              </p>
              <p className="mt-5 leading-8 text-slate">{post.excerpt}</p>
              <a href="#" className="mt-6 inline-flex items-center gap-2 text-sm font-black uppercase tracking-[0.14em] text-navy transition hover:text-gold">
                Read Article <ArrowRight size={17} />
              </a>
            </article>
          ))}
        </div>
      </MotionSection>
      <MotionSection className="bg-navy text-white">
        <div className="section-shell flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="eyebrow text-gold">Newsletter</p>
            <h2 className="mt-4 text-4xl font-black">Get practical coaching notes.</h2>
            <p className="mt-4 max-w-2xl leading-8 text-silver">
              Newsletter signup placeholder for adaptive training tips, recovery ideas, mobility work, and wellness resources.
            </p>
          </div>
          <form className="flex w-full max-w-md flex-col gap-3 sm:flex-row">
            <input
              className="min-h-12 flex-1 rounded-full border border-white/18 bg-white px-5 text-navy outline-none focus:border-gold"
              type="email"
              placeholder="Email address"
              aria-label="Email address"
            />
            <ButtonLink href="/contact">Sign Up</ButtonLink>
          </form>
        </div>
      </MotionSection>
    </>
  );
}
