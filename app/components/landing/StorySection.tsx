import { CtaButton } from "./CtaButton";
import { ProductImage, repeatImages } from "./images";
import type { ImageContent } from "./types";
import type { LandingPageContent } from "./types";

type StorySectionProps = {
  content: LandingPageContent["story"];
  productImages: ImageContent[];
};

export function StorySection({ content, productImages }: StorySectionProps) {
  const images = repeatImages(productImages, 3);
  const title =
    content.title === "Designed for the quiet luxury of everyday comfort."
      ? "Be your best self."
      : content.title;
  const ctaLabel =
    content.ctaLabel === "Read customer stories"
      ? "Customize Your Outfit"
      : content.ctaLabel;
  const ctaHref = content.ctaHref === "#reviews" ? "#customize" : content.ctaHref;
  const paragraphs = [
    "Hi! My name's [Insert Name], and I founded [Insert] in ____.",
    content.body,
    "Fusce non nibh luctus, dignissim risus quis, bibendum dolor. Donec placerat volutpat ligula, ac consectetur felis varius non. Aliquam a nunc rutrum, porttitor dolor eu, pellentesque est. Vivamus id arcu congue, faucibus libero nec, placerat ligula.",
    "Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Sed eu nisl a metus ultrices sodales.",
    "Fusce non ante velit. Sed auctor odio eu semper molestie. Nam mattis, sapien eget lobortis fringilla, eros ipsum tristique tellus, ac convallis urna massa at nibh.",
    "Duis non fermentum augue. Vivamus laoreet aliquam risus, sed euismod leo aliquam ut. Vivamus in felis eu lacus feugiat aliquam nec in sapien.",
    "Cras mattis varius mollis.",
  ];

  return (
    <section className="bg-[#F0EEEF] px-3 font-sofia">
      <div className="mx-auto max-w-[92rem] px-5 py-10 md:px-[5rem] lg:py-[6.75rem] xl:px-[7.5rem]">
        <h2 className="mx-auto mb-8 max-w-[18rem] text-center text-[1.48rem] font-semibold leading-tight text-[#2A2996] lg:hidden">
          {title}
        </h2>

        <div className="grid gap-11 lg:grid-cols-[24rem_minmax(0,1fr)] lg:items-center lg:gap-[4rem] xl:grid-cols-[35rem_minmax(0,1fr)] xl:gap-[8rem]">
          <div className="relative mx-auto min-h-[19rem] w-full max-w-[19rem] lg:mx-0 lg:min-h-[32rem] lg:max-w-none xl:min-h-[46rem]">
            <ProductImage
              alt="Product lifestyle image"
              className="absolute left-[24%] top-[6%] h-[78%] w-[59%] object-cover lg:left-[5rem] lg:top-[2.5rem] lg:h-[24.5rem] lg:w-[18rem] xl:left-[7.35rem] xl:top-[3rem] xl:h-[35.5rem] xl:w-[26.5rem]"
              image={images[1]}
            />
            <ProductImage
              alt="Product lifestyle image"
              className="absolute left-[10%] top-0 h-[4.9rem] w-[4.9rem] border-[0.28rem] border-[#F0EEEF] object-cover lg:left-0 lg:top-0 lg:h-[8.4rem] lg:w-[8.4rem] xl:h-[11.9rem] xl:w-[11.9rem]"
              image={images[0]}
            />
            <ProductImage
              alt="Product lifestyle image"
              className="absolute bottom-[8%] right-[7%] h-[5rem] w-[5.2rem] border-[0.28rem] border-[#F0EEEF] object-cover lg:bottom-0 lg:right-0 lg:h-[8.5rem] lg:w-[6.6rem] xl:h-[12.25rem] xl:w-[9.45rem]"
              image={images[2]}
            />
          </div>

          <div className="mx-auto w-full max-w-[38rem] lg:mx-0 lg:max-w-none lg:pt-[0.7rem]">
            <h2 className="hidden max-w-xl text-[2.35rem] font-semibold leading-tight text-[#2A2996] lg:block xl:text-[3.08rem]">
              {title}
            </h2>
            <div className="max-w-none space-y-[1.28rem] text-[13.5px] font-normal leading-[21px] tracking-[0.03em] text-[#6C6C6C] lg:mt-[2rem] lg:max-w-[48rem] lg:space-y-[1.15rem] lg:text-[15px] lg:leading-[23px] xl:mt-[3.05rem] xl:space-y-[1.45rem]">
              {paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <CtaButton
              className="mt-[2.25rem] hidden lg:flex lg:mx-0 xl:mt-[2.65rem]"
              href={ctaHref}
              label={ctaLabel}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
