import { useRef, useState } from "react";
import { CtaButton } from "./CtaButton";
import { Icon } from "./Icon";
import { ProductImage, productImagesFromProducts, repeatImages } from "./images";
import type { LandingPageContent, LandingProduct } from "./types";

const brandLogos = [
  {
    src: "/image/eco_style.png",
    alt: "Eco-Stylist",
  },
  {
    src: "/image/canadian.png",
    alt: "Canadian Living",
  },
  {
    src: "/image/jillian.png",
    alt: "Jillian Harris",
  },
  {
    src: "/image/eco_hum.png",
    alt: "The Eco Hub",
  },
  {
    src: "/image/thertunder.png",
    alt: "Trendhunter",
  },
];

type AsSeenProductSectionProps = {
  content: LandingPageContent["asSeen"];
  homeContent: LandingPageContent["home"];
  products: LandingProduct[];
};

export function AsSeenProductSection({
  content,
  homeContent,
  products,
}: AsSeenProductSectionProps) {
  const slides = repeatImages(productImagesFromProducts(products), 8);
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeLogoPage, setActiveLogoPage] = useState(0);
  const logoCarouselRef = useRef<HTMLDivElement>(null);
  const activeImage = slides[activeIndex];
  const logoPageCount = 3;

  function showPrevious() {
    setActiveIndex((current) => (current === 0 ? slides.length - 1 : current - 1));
  }

  function showNext() {
    setActiveIndex((current) => (current + 1) % slides.length);
  }

  function scrollToLogoPage(pageIndex: number) {
    const carousel = logoCarouselRef.current;

    if (!carousel) return;

    const maxScroll = carousel.scrollWidth - carousel.clientWidth;
    const target =
      maxScroll * (pageIndex / Math.max(logoPageCount - 1, 1));

    carousel.scrollTo({ left: target, behavior: "smooth" });
    setActiveLogoPage(pageIndex);
  }

  function handleLogoScroll() {
    const carousel = logoCarouselRef.current;

    if (!carousel) return;

    const maxScroll = carousel.scrollWidth - carousel.clientWidth;

    if (maxScroll <= 0) {
      setActiveLogoPage(0);
      return;
    }

    const nextPage = Math.round((carousel.scrollLeft / maxScroll) * (logoPageCount - 1));
    setActiveLogoPage(nextPage);
  }

  return (
    <section className="relative overflow-x-hidden z-0 -mt-20 bg-[#fbfaf8] px-3 pb-16 md:mt-0">
      
      <div className="mx-auto max-w-[92rem] bg-white">
        <div className="absolute left-1/2 h-1/2 w-screen -translate-x-1/2" style={{
            background:
              "linear-gradient(180deg, #F9F0E5 0%, rgba(249, 240, 229, 0.18) 43.05%, rgba(249, 240, 229, 0) 100%)",
          }}/>
        <div
          className=" px-5 pb-8 pt-20 md:px-[5rem] md:pb-[3.25rem] md:pt-[5rem] xl:px-[7.5rem]"
        >
          
          <p className="mb-8 text-center text-sm lowercase tracking-[0.16em] text-[#8c8378] md:mb-9">
            {content.eyebrow}
          </p>
          <div
            className="-mx-5 overflow-x-auto scroll-smooth px-5 [scrollbar-width:none] md:mx-0 md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden"
            onScroll={handleLogoScroll}
            ref={logoCarouselRef}
          >
            <div className="flex snap-x snap-mandatory items-center md:grid md:grid-cols-5 md:gap-6">
              {brandLogos.map((logo) => (
                <div
                  className="grid h-12 min-w-[33.333%] snap-center place-items-center px-2 md:min-w-0 md:px-0"
                  key={logo.src}
                >
                  <img
                    alt={logo.alt}
                    className="max-h-9 max-w-full object-contain opacity-40 grayscale md:max-h-11"
                    draggable={false}
                    src={logo.src}
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="mt-8 flex justify-center gap-3 md:hidden">
            {Array.from({ length: logoPageCount }).map((_, dot) => (
              <button
                aria-label={`Show logo group ${dot + 1}`}
                className={`h-2.5 w-2.5 rounded-full transition ${
                  dot === activeLogoPage ? "bg-[#07045c]" : "bg-[#d7d0c8]"
                }`}
                key={dot}
                onClick={() => scrollToLogoPage(dot)}
                type="button"
              />
            ))}
          </div>
        </div>

        <div className="grid gap-8 px-5 pb-16 pt-12 md:px-[5rem] md:py-20 lg:grid-cols-[minmax(0,24rem)_minmax(0,25rem)] lg:justify-center lg:gap-10 lg:py-24 xl:grid-cols-[31rem_31.75rem] xl:gap-36 xl:px-[7.5rem]">
          <h2 className="mx-auto max-w-[19rem] text-center text-[1.55rem] font-semibold leading-[1.18] text-[#07045c] lg:hidden">
            {homeContent.title}
          </h2>

          <div className="order-3 lg:order-1 lg:pt-2">
            <h2 className="hidden max-w-xl text-[1.65rem] font-semibold leading-tight text-[#07045c] md:text-[2rem] lg:block">
              {homeContent.title}
            </h2>
            <p className="mt-5 hidden max-w-xl text-sm leading-7 text-[#69656e] lg:block">
              {homeContent.description}
            </p>

            <div className="mt-10 divide-y divide-[#ded9d4] lg:mt-16 lg:space-y-7 lg:divide-y-0">
              {homeContent.benefits.slice(0, 4).map((benefit, index) => (
                <div
                  className="mx-auto flex max-w-[20rem] flex-col items-center px-4 py-9 text-center first:pt-0 lg:mx-0 lg:max-w-[28rem] lg:flex-row lg:items-start lg:gap-5 lg:px-0 lg:py-0 lg:text-left"
                  key={benefit.title}
                >
                  <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#eadcc9] bg-[#fbfaf8] text-sm font-semibold text-[#07045c]">
                    <Icon
                      alt=""
                      className="h-5 w-5 object-contain"
                      name={(["cloud", "sun_moon", "leaf", "wave"] as const)[index]}
                    />
                  </div>
                  <div>
                    <h3 className="mt-5 text-[1.15rem] font-semibold leading-6 text-[#07045c] lg:mt-0">
                      {benefit.title}
                    </h3>
                    <p className="mt-3 text-[0.78rem] leading-[1.35] tracking-[0.01em] text-[#69656e] lg:mt-2 lg:text-[0.72rem] lg:leading-5">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mx-auto mt-2 max-w-[20rem] lg:hidden">
              <CtaButton />
              <div className="mt-3 flex items-center justify-center gap-3">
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

          <div className="relative order-2 mx-auto w-full max-w-[31.75rem] lg:mx-0">
            <button
              aria-label="Previous gallery image"
              className="absolute left-0 top-[10.8rem] z-10 grid h-10 w-10 -translate-y-1/2 place-items-center transition hover:opacity-70 lg:-left-14 lg:top-1/2 lg:h-12 lg:w-12"
              onClick={showPrevious}
              type="button"
            >
              <Icon alt="" className="h-5 w-3 lg:h-6 lg:w-4" name="prev" />
            </button>
            <div className="relative mx-auto h-[21.625rem] w-[14.4375rem] overflow-hidden bg-[#f2e7d8] lg:h-[33.75rem] lg:w-full lg:max-w-[25.125rem]">
              <ProductImage
                alt={products[0]?.title ?? "Product gallery"}
                className="h-full w-full object-cover"
                image={activeImage}
              />
              <div className="absolute bottom-4 left-1/2 grid w-[10rem] -translate-x-1/2 grid-cols-8 gap-1 lg:w-[13.5rem] lg:gap-1.5">
                {slides.slice(0, 8).map((slide, index) => (
                  <button
                    aria-label={`Show gallery image ${index + 1}`}
                    className={`aspect-[3/4] overflow-hidden transition ${
                      index === activeIndex
                        ? "border border-white bg-white p-0.5"
                        : "border-0 p-0 opacity-80 hover:opacity-100"
                    }`}
                    key={`${slide.url}-${index}`}
                    onClick={() => setActiveIndex(index)}
                    type="button"
                  >
                    <ProductImage
                      alt=""
                      className="h-full w-full object-cover"
                      image={slide}
                    />
                  </button>
                ))}
              </div>
            </div>
            <button
              aria-label="Next gallery image"
              className="absolute right-0 top-[10.8rem] z-10 grid h-10 w-10 -translate-y-1/2 place-items-center transition hover:opacity-70 lg:-right-14 lg:top-1/2 lg:h-12 lg:w-12"
              onClick={showNext}
              type="button"
            >
              <Icon alt="" className="h-5 w-3 lg:h-6 lg:w-4" name="next" />
            </button>

            <p className="mt-2 text-center text-[0.7rem] text-[#8b8580] lg:mt-4">
              {products[0]?.title ?? "White Robe"}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
