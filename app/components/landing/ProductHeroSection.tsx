import { useMemo } from "react";
import { CtaButton } from "./CtaButton";
import { fallbackReviews } from "./data";
import { Icon } from "./Icon";
import { ProductImage, repeatImages } from "./images";
import type {
  ImageContent,
  LandingPageContent,
  LandingProduct,
  LandingReview,
} from "./types";

type ProductHeroSectionProps = {
  content: LandingPageContent["hero"];
  product?: LandingProduct;
  productImages: ImageContent[];
  reviews: LandingReview[];
};

const heroBullets = [
  {
    icon: "sun_moon" as const,
    text: "Beautiful, comfortable loungewear for day or night.",
  },
  {
    icon: "cart" as const,
    text: "No wasteful extras, like tags or plastic packaging.",
  },
  {
    icon: "wave" as const,
    text: "Our signature fabric is incredibly comfortable - unlike anything you've ever felt.",
  },
];

export function ProductHeroSection({
  content,
  product,
  productImages,
  reviews,
}: ProductHeroSectionProps) {
  const gallery = useMemo(() => getGallery(productImages, product), [
    product,
    productImages,
  ]);
  const review = reviews[0] ?? fallbackReviews[0];
  const title = product?.title ?? "White Robe";

  return (
    <section className="relative z-10 bg-[#fbf0df] pt-3 md:px-0 lg:px-3">
      <div className="mx-auto max-w-[92rem] bg-[#fbfaf8]">
        <div className="bg-[#fbf0df] px-4 py-3 text-center text-sm font-semibold uppercase tracking-[0.08em] text-[#5f5b57] md:py-2 md:text-[0.66rem] md:tracking-[0.16em]">
          <span className="md:hidden">Free shipping on orders &gt; $200</span>
          <span className="hidden md:inline">
            Consciously made butter soft staples for every day or night | Free
            shipping on orders + $200 | easy 45 day return window.
          </span>
        </div>

        <div className="relative px-5 pb-10 pt-4 md:px-12 md:pt-6 lg:px-[5rem] xl:px-[7.5rem]">
          <a
            className="mx-auto block w-fit lg:mx-0"
            href="/"
          >
            <img
              alt={content.logoText}
              className="h-auto w-[12.5rem]"
              height={36}
              src="/image/Logotype.svg"
              width={200}
            />
          </a>

          <div className="grid gap-8 pt-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-12 lg:pt-7">
            <h1 className="mx-auto max-w-[28rem] text-center text-[2rem] font-semibold leading-[1.2] text-[#07045c] md:text-[3.25rem] lg:mx-0 lg:max-w-[34rem] lg:text-left lg:leading-[1.08]">
              {content.title}
            </h1>

            <div className="relative flex h-[13.3035rem] w-full items-center justify-center gap-1 overflow-hidden lg:col-start-2 lg:row-span-3 lg:h-[26.41rem]">
              <div className="absolute inset-x-0 top-[22%] h-[46%] bg-[linear-gradient(180deg,rgba(249,240,229,0.7)_0%,rgba(249,240,229,0.217)_100%)]" />
              <ProductImage
                alt={title}
                className="z-10 h-[9.6rem] w-[6.6rem] shrink-0 translate-x-[0.45rem] object-cover lg:h-[62%] lg:w-auto lg:translate-x-0 lg:object-contain"
                image={gallery[0]}
              />
              <ProductImage
                alt={title}
                className="z-20 h-full w-[8.35rem] shrink-0 object-cover lg:w-auto lg:object-contain"
                image={gallery[1]}
              />
              <ProductImage
                alt={title}
                className="z-10 h-[9.6rem] w-[6.6rem] shrink-0 -translate-x-[0.45rem] object-cover lg:h-[62%] lg:w-auto lg:translate-x-0 lg:object-contain"
                image={gallery[2]}
              />
            </div>

            <div className="mx-auto w-full max-w-[26rem] lg:mx-0">
              <div className="space-y-6 lg:space-y-5">
                {heroBullets.map((bullet) => (
                  <div className="flex gap-5 lg:max-w-md lg:gap-4" key={bullet.text}>
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#fbf0df] text-[#07045c] lg:h-7 lg:w-7 lg:border lg:border-[#e4d5bd] lg:bg-white">
                      <Icon
                        alt=""
                        className="h-5 w-5 object-contain lg:h-4 lg:w-4"
                        name={bullet.icon}
                      />
                    </span>
                    <p className="text-base leading-7 text-[#68656b] lg:text-sm lg:leading-6 lg:text-[#5e5a62]">
                      {bullet.text}
                    </p>
                  </div>
                ))}
              </div>

              <CtaButton className="mt-8 mb-12 lg:mx-0" href={content.ctaHref} label={content.ctaLabel} />
            </div>
          </div>

          <article className="relative z-30 mt-9 w-full rounded-[0.55rem] bg-white p-5 shadow-[0_18px_40px_rgba(12,11,67,0.12)] md:absolute md:translate-y-[-25%] md:left-12 md:mt-0 md:max-w-[31rem] md:rounded-[0.35rem] lg:left-[5rem] xl:left-[7.5rem]">
            <div className="flex items-center gap-3">
              {review.image ? (
                <img
                  alt={review.image.altText ?? review.author}
                  className="h-10 w-10 rounded-full object-cover"
                  src={review.image.url}
                />
              ) : (
                <span className="grid h-10 w-10 place-items-center rounded-full bg-[#f2e7d8] text-sm font-semibold text-[#07045c]">
                  {review.author.slice(0, 1)}
                </span>
              )}
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-3">
                  <p className="text-sm font-semibold text-[#1f1f25]">
                    {review.author}
                  </p>
                  <span className="flex items-center gap-0.5">
                    {Array.from({ length: review.rating }, (_, index) => (
                      <Icon
                        alt=""
                        className="h-3 w-3 object-contain"
                        key={index}
                        name="star"
                      />
                    ))}
                  </span>
                  <p className="text-xs text-[#77737c]">
                    One of {reviews.length || 3}+ 5 Star Reviews Online
                  </p>
                </div>
              </div>
            </div>
            <p className="mt-4 text-xs leading-6 text-[#66616a]">
              {review.quote}
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

function getGallery(productImages: ImageContent[], product?: LandingProduct) {
  const images = [
    ...productImages,
    ...(product?.images?.nodes ?? []),
    ...(product?.featuredImage ? [product.featuredImage] : []),
  ];
  const uniqueImages = new Map<string, ImageContent>();

  images.forEach((image) => {
    uniqueImages.set(image.url, image);
  });

  return repeatImages([...uniqueImages.values()], 3);
}
