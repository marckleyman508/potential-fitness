import { ButtonLink } from "./button-link";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  text: string;
  cta?: string;
  ctaHref?: string;
};

export function PageHero({ eyebrow, title, text, cta, ctaHref }: PageHeroProps) {
  return (
    <section className="bg-navy text-white">
      <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
        <p className="eyebrow text-gold">{eyebrow}</p>
        <h1 className="mt-5 max-w-4xl text-4xl font-black leading-tight md:text-6xl">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-9 text-silver md:text-xl">{text}</p>
        {cta && ctaHref ? (
          <div className="mt-8">
            <ButtonLink href={ctaHref}>{cta}</ButtonLink>
          </div>
        ) : null}
      </div>
    </section>
  );
}
