import { useState } from "react";
import { CtaButton } from "./CtaButton";
import { Icon } from "./Icon";
import type { LandingPageContent } from "./types";

type ComfortSectionProps = {
  content: LandingPageContent["comfort"];
};

export function ComfortSection({ content }: ComfortSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const features = [
    {
      title: "You save.",
      description: "Browse our store and find something you love.",
      icon: "cart",
    },
    {
      title: "We ship.",
      description: "We ship your items within 1-2 days of receiving your order.",
      icon: "car",
    },
    {
      title: "You enjoy!",
      description: "Wear hernest around the house, out on the town, or in bed.",
      icon: "sun_moon",
    },
  ] as const;

  function showPrevious() {
    setActiveIndex((current) =>
      current === 0 ? features.length - 1 : current - 1
    );
  }

  function showNext() {
    setActiveIndex((current) => (current + 1) % features.length);
  }

  return (
    <section className="bg-white px-3 py-[3.2rem] font-sofia md:py-[5.7rem]" id="customize">
      <div className="mx-auto max-w-[92rem] px-5 md:px-[5rem] xl:px-[7.5rem]">
        <h2 className="text-center text-[1.52rem] font-semibold leading-tight text-[#07045c] md:text-[2rem]">
          {content.eyebrow}
        </h2>

        <div className="relative mx-auto mt-7 max-w-[69rem] md:mt-12">
          <button
            aria-label="Previous comfort feature"
            className="absolute left-[-1.25rem] top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center lg:hidden"
            onClick={showPrevious}
            type="button"
          >
            <Icon alt="" className="h-5 w-3 object-contain" name="prev" />
          </button>
          <button
            aria-label="Next comfort feature"
            className="absolute right-[-1.25rem] top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center lg:hidden"
            onClick={showNext}
            type="button"
          >
            <Icon alt="" className="h-5 w-3 object-contain" name="next" />
          </button>

          <div className="grid gap-6 lg:grid-cols-3 xl:gap-[2.45rem]">
          {features.map((feature, index) => (
            <article
              className={`${
                index === activeIndex ? "flex" : "hidden"
              } mx-auto aspect-square w-full max-w-[13.75rem] flex-col items-center justify-center rounded-[0.35rem] px-6 text-center lg:flex lg:max-w-none lg:px-8 ${
                index === 1 ? "bg-[#F9F0E5]" : "bg-[#F0EEEF]"
              }`}
              key={feature.title}
            >
              <Icon
                alt=""
                className="h-12 w-12 object-contain"
                name={feature.icon}
              />
              <h3 className="mt-7 text-[1.18rem] font-semibold leading-none text-[#07045c] lg:mt-8 lg:text-[1.35rem]">
                {feature.title}
              </h3>
              <p className="mt-4 max-w-[10.5rem] text-[0.78rem] leading-[1.45] tracking-[0.03em] text-[#6C6C6C] lg:mt-7 lg:max-w-[16.5rem] lg:text-[0.9rem] lg:leading-[1.55]">
                {feature.description}
              </p>
            </article>
          ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center md:mt-[3.3rem]">
          <CtaButton href={content.ctaHref} label={content.ctaLabel} />
          <div className="mt-4 flex items-center justify-center gap-3">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, index) => (
                <Icon
                  alt=""
                  className="h-3.5 w-3.5 object-contain"
                  key={index}
                  name="star"
                />
              ))}
            </div>
            <p className="text-[0.7rem] leading-none text-[#8b8580]">
              Over 500+ 5 Star Reviews Online
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
