import { fallbackReviews } from "./data";
import type { LandingPageContent, LandingReview } from "./types";

type HeroSectionProps = {
  content: LandingPageContent["hero"];
  review?: LandingReview;
};

export function HeroSection({
  content,
  review = fallbackReviews[0],
}: HeroSectionProps) {
  return (
    <section className="mx-auto grid min-h-screen max-w-7xl content-center gap-10 px-5 py-8 md:grid-cols-[0.96fr_1.04fr] md:px-8">
      <div className="flex flex-col justify-center">
        <a className="mb-16 inline-flex w-fit items-center gap-3" href="/">
          <span className="grid h-10 w-10 place-items-center bg-[#111111] text-sm font-semibold text-white">
            B
          </span>
          <span className="font-sofia text-2xl font-semibold tracking-normal">
            {content.logoText}
          </span>
        </a>

        <div className="grid gap-7 lg:grid-cols-[1fr_0.76fr] lg:items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#866a46]">
              {content.eyebrow}
            </p>
            <h1 className="mt-5 max-w-xl text-5xl font-semibold leading-[1.02] text-[#171717] md:text-7xl">
              {content.title}
            </h1>
            <p className="mt-6 max-w-md text-base leading-8 text-[#5f6468]">
              {content.description}
            </p>
            <a
              className="mt-8 inline-flex h-12 items-center justify-center bg-[#171717] px-6 text-sm font-semibold text-white transition hover:bg-[#3a332c]"
              href={content.ctaHref}
            >
              {content.ctaLabel}
            </a>
          </div>

          <blockquote className="mt-8 border-l border-[#c8b89f] pl-5 lg:mt-28">
            <p className="text-lg leading-8 text-[#2d3032]">"{review.quote}"</p>
            <footer className="mt-5 text-sm font-semibold text-[#171717]">
              {review.author}
            </footer>
          </blockquote>
        </div>
      </div>

      <div className="relative flex min-h-[34rem] items-center justify-center overflow-hidden">
        <img
          alt={content.images[0].altText ?? ""}
          className="absolute left-0 h-[68%] w-[42%] object-cover opacity-95"
          src={content.images[0].url}
        />
        <img
          alt={content.images[1].altText ?? ""}
          className="relative z-10 h-[88%] w-[58%] object-cover shadow-2xl"
          src={content.images[1].url}
        />
        <img
          alt={content.images[2].altText ?? ""}
          className="absolute right-0 h-[68%] w-[42%] object-cover opacity-95"
          src={content.images[2].url}
        />
      </div>
    </section>
  );
}
