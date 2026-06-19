import { useState } from "react";
import { CtaButton } from "./CtaButton";
import { Icon } from "./Icon";
import { ProductImage, repeatImages } from "./images";
import type { ImageContent, LandingPageContent } from "./types";

type FaqSectionProps = {
  content: LandingPageContent["faq"];
  productImages: ImageContent[];
};

export function FaqSection({ content, productImages }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState(0);
  const images = repeatImages(productImages, 3);

  return (
    <section className="bg-white py-[3.2rem] font-sofia md:py-[6.5rem]" id="faq">
      <div className="mx-auto grid max-w-[92rem] gap-16 px-5 md:px-[5rem] xl:grid-cols-[minmax(0,43rem)_minmax(24rem,28rem)] xl:items-center xl:justify-between xl:gap-16 xl:px-[7.5rem]">
        <div>
          <h2 className="mx-auto max-w-[15rem] text-center text-[1.55rem] font-semibold lowercase leading-[1.15] text-[#07045c] md:mx-0 md:max-w-none md:text-left md:text-[2.75rem] md:normal-case">
            {content.eyebrow}
          </h2>

          <div className="mt-8 border-t border-[#e4e4e4] md:mt-[4.55rem]">
            {content.items.map((item, index) => {
              const isOpen = index === openIndex;

              return (
                <div className="border-b border-[#e4e4e4]" key={item.question}>
                  <button
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-6 py-[1rem] text-left md:py-[1.35rem]"
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    type="button"
                  >
                    <span className="text-[1rem] font-semibold leading-6 tracking-[0.03em] text-[#07045c] md:text-[1.28rem] md:leading-7">
                      {item.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className="relative h-7 w-7 shrink-0 md:h-8 md:w-8"
                    >
                      <span className="absolute left-1/2 top-1/2 h-[0.12rem] w-[1.05rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#07045c] transition-transform duration-300 ease-out md:w-[1.25rem]" />
                      <span
                        className={`absolute left-1/2 top-1/2 h-[1.05rem] w-[0.12rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#07045c] transition-all duration-300 ease-out md:h-[1.25rem] ${
                          isOpen ? "rotate-90 scale-y-0 opacity-0" : "rotate-0 scale-y-100 opacity-100"
                        }`}
                      />
                    </span>
                  </button>
                  <div
                    className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-[39rem] pb-[1rem] pr-7 text-[0.78rem] leading-[1.55] tracking-[0.03em] text-[#6C6C6C] md:pb-[1.55rem] md:pr-12 md:text-[1rem] md:leading-[1.65]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-[1.8rem] md:hidden">
            <CtaButton />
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
              <p className="text-[0.68rem] leading-none text-[#8b8580]">
                Over 500+ 5 Star Reviews Online
              </p>
            </div>
          </div>
        </div>

        <div className="relative hidden min-h-[39.5rem] xl:block">
          <div className="absolute left-[4rem] top-[7.6rem] h-[13.2rem] w-[13.2rem] bg-[#FCF8F2]" />
          <div className="absolute bottom-[4.8rem] right-[1.1rem] h-[13.5rem] w-[13.5rem] bg-[#FCF8F2]" />
          <ProductImage
            alt="Product FAQ image"
            className="absolute right-[2.1rem] top-0 h-[17.9rem] w-[11.9rem] object-cover"
            image={images[2]}
          />
          <ProductImage
            alt="Product FAQ image"
            className="absolute left-[7.5rem] top-[9.2rem] z-10 h-[25.3rem] w-[16.1rem] object-cover"
            image={images[0]}
          />
          <ProductImage
            alt="Product FAQ image"
            className="absolute bottom-0 left-[1.9rem] h-[11.2rem] w-[15.2rem] object-cover"
            image={images[1]}
          />
        </div>
      </div>
    </section>
  );
}
