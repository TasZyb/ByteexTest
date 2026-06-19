import { CtaButton } from "./CtaButton";
import { Icon } from "./Icon";
import { ProductImage, repeatImages } from "./images";
import type { ImageContent, LandingPageContent } from "./types";

type FindLoveSectionProps = {
  content: LandingPageContent["findLove"];
  productImages: ImageContent[];
};

export function FindLoveSection({ content, productImages }: FindLoveSectionProps) {
  const images = repeatImages(productImages, 3);
  const trustItems = [
    {
      icon: "car",
      text: "FREE Shipping on Orders over $200",
    },
    {
      icon: "def",
      text: "Over 500+ 5 Star Reviews Online",
    },
    {
      icon: "cart",
      text: "Made ethically and responsibly.",
    },
  ] as const;

  return (
    <section
      className="bg-[linear-gradient(180deg,#fff_0%,#fff_69%,#F9F0E5_100%)] px-3 py-[3rem] font-sofia md:py-[4.9rem]"
      id="love"
    >
      <div className="mx-auto max-w-[92rem] px-5 text-center md:px-[5rem] xl:px-[7.5rem]">
        <h2 className="mx-auto max-w-3xl text-[1.5rem] font-semibold leading-tight text-[#07045c] md:text-[2rem]">
          {content.title}
        </h2>
        <p className="mx-auto mt-4 max-w-[38rem] text-[0.8rem] leading-[1.55] tracking-[0.03em] text-[#6C6C6C] md:mt-5 md:text-[0.95rem]">
          <span className="md:hidden">Click below to browse our collection!</span>
          <span className="hidden md:inline">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce lobortis sapien
            facilisis tincidunt pellentesque. In eget ipsum et felis finibus consequat.
          </span>
        </p>

        <div className="relative mx-auto mt-7 flex h-[11.5rem] max-w-[19rem] items-center justify-center overflow-hidden md:mt-[3.25rem] md:h-[23.7rem] md:max-w-[49.5rem]">
          <div className="absolute inset-x-0 top-[30%] mx-auto h-[5.35rem] max-w-[19rem] bg-[#FCF8F2] md:top-[32%] md:h-[9.5rem] md:max-w-[53rem]" />
          <ProductImage
            alt="Product inspiration image"
            className="relative z-10 h-[7.2rem] w-[5.1rem] translate-x-[0.8rem] object-cover md:h-[19.85rem] md:w-[12.8rem] md:translate-x-[1.4rem]"
            image={images[0]}
          />
          <ProductImage
            alt="Product inspiration image"
            className="relative z-20 h-[10.5rem] w-[6.8rem] object-cover md:h-[23.7rem] md:w-[16rem]"
            image={images[1]}
          />
          <ProductImage
            alt="Product inspiration image"
            className="relative z-10 h-[7.2rem] w-[5.1rem] -translate-x-[0.8rem] object-cover md:h-[19.85rem] md:w-[12.8rem] md:-translate-x-[1.4rem]"
            image={images[2]}
          />
        </div>

        <div className="mt-[2.45rem] md:mt-[3.4rem]">
          <CtaButton />

          <div className="mt-3 hidden flex-col items-center gap-2 md:flex">
            <p className="text-[0.62rem] leading-none text-[#16a34a]">
              ⓘ Ships in 1-2 Days
            </p>
            <div className="flex items-center justify-center gap-1.5">
              {["visa", "mc", "amex", "pay", "shop", "klarna", "apple"].map(
                (method) => (
                  <span
                    className="rounded-[0.12rem] border border-[#d8d8d8] bg-white px-1.5 py-0.5 text-[0.42rem] font-semibold uppercase leading-none text-[#466]"
                    key={method}
                  >
                    {method}
                  </span>
                )
              )}
            </div>
          </div>

          <div className="mt-3 flex items-center justify-center gap-3 md:hidden">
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

          <div className="mx-auto mt-6 hidden max-w-[37rem] grid-cols-3 divide-x divide-[#ddd6ce] md:grid">
            {trustItems.map((item) => (
              <div className="flex items-center justify-center gap-3 px-5" key={item.text}>
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#e5e1dc]">
                  <Icon alt="" className="h-4 w-4 object-contain" name={item.icon} />
                </span>
                <p className="text-left text-[0.8rem] leading-[1.25] tracking-[0.03em] text-[#6C6C6C]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
