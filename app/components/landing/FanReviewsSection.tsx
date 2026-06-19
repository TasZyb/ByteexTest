import { useEffect, useMemo, useState } from "react";
import { CtaButton } from "./CtaButton";
import { fallbackReviews } from "./data";
import { Icon } from "./Icon";
import { ProductImage, repeatImages } from "./images";
import type { ImageContent, LandingPageContent, LandingReview } from "./types";

type FanReviewsSectionProps = {
  content: LandingPageContent["reviews"];
  productImages: ImageContent[];
  reviews: LandingReview[];
  reviewsError?: string | null;
};

export function FanReviewsSection({
  content,
  productImages,
  reviews,
  reviewsError,
}: FanReviewsSectionProps) {
  const reviewItems = reviews.length > 0 ? reviews : fallbackReviews;
  const fanImages = repeatImages(productImages, 20);
  const ctaLabel =
    content.ctaLabel === "Explore comfort questions"
      ? "Customize Your Outfit"
      : content.ctaLabel;
  const ctaHref = content.ctaHref === "#faq" ? "#customize" : content.ctaHref;
  const [activeIndex, setActiveIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState<"next" | "prev" | null>(
    null
  );
  const [expandedReviewId, setExpandedReviewId] = useState<string | null>(null);
  const carouselReviews = useMemo(() => {
    return [-2, -1, 0, 1, 2].map((offset) => {
      const index =
        (activeIndex + offset + reviewItems.length) % reviewItems.length;
      return { review: reviewItems[index], offset };
    });
  }, [activeIndex, reviewItems]);

  useEffect(() => {
    if (!slideDirection) return;

    const timeout = window.setTimeout(() => {
      setActiveIndex((current) => {
        if (slideDirection === "next") {
          return (current + 1) % reviewItems.length;
        }

        return current === 0 ? reviewItems.length - 1 : current - 1;
      });
      setSlideDirection(null);
    }, 320);

    return () => window.clearTimeout(timeout);
  }, [reviewItems.length, slideDirection]);

  function showPrevious() {
    if (slideDirection) return;
    setSlideDirection("prev");
  }

  function showNext() {
    if (slideDirection) return;
    setSlideDirection("next");
  }

  function reviewCardScale(offset: number) {
    const focusedOffset =
      slideDirection === "next" ? 1 : slideDirection === "prev" ? -1 : 0;

    return offset === focusedOffset ? 1 : 0.88;
  }

  function reviewQuote(review: LandingReview) {
    return (
      review.quote ||
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque sed sollicitudin dolor, non sodales justo. Aenean eget aliquet mi."
    );
  }

  function shouldClampReview(review: LandingReview) {
    return reviewQuote(review).length > 260;
  }

  const trackTranslate =
    slideDirection === "next"
      ? "-40%"
      : slideDirection === "prev"
        ? "0%"
        : "-20%";
  const mobileTrackTranslate =
    slideDirection === "next"
      ? "-60%"
      : slideDirection === "prev"
        ? "-20%"
        : "-40%";

  return (
    <section className="overflow-hidden bg-white px-3 py-[2.6rem] font-sofia md:py-[4.4rem]" id="reviews">
      <div className="mx-auto max-w-[92rem]">
        <div className="mx-auto max-w-[43rem] px-5 text-center md:px-0">
          <h2 className="text-[2.05rem] font-semibold leading-tight text-[#07045c] md:text-[2rem]">
            {content.eyebrow}
          </h2>
          <p className="mx-auto mt-8 max-w-[32rem] text-[1.05rem] leading-[1.75] tracking-[0.03em] text-[#6C6C6C] md:mt-7 md:max-w-[36rem] md:text-[0.95rem] md:leading-[1.65]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce lobortis
            sapien facilisis tincidunt pellentesque. In eget ipsum et felis finibus
            consequat. Fusce non nibh luctus.
          </p>
        </div>

        <div className="mt-[3.7rem] grid grid-cols-4 gap-1 md:mt-[4.6rem] md:grid-cols-10 md:gap-1.5">
          {fanImages.map((image, index) => (
            <div
              className={`aspect-square overflow-hidden bg-[#f2e7d8] md:block md:aspect-[1.45/1] ${
                index > 7 ? "hidden" : ""
              }`}
              key={`${image.url}-${index}`}
            >
              <ProductImage
                alt={`Fan product image ${index + 1}`}
                className="h-full w-full object-cover"
                image={image}
              />
            </div>
            ))}
        </div>

        <div className="relative mx-auto mt-12 max-w-[28.25rem] px-10 lg:hidden">
          <button
            aria-label="Previous review"
            className="absolute left-0 top-[9.2rem] z-10 grid h-10 w-10 -translate-y-1/2 place-items-center transition hover:opacity-70"
            onClick={showPrevious}
            type="button"
          >
            <Icon alt="" className="h-6 w-4" name="prev" />
          </button>

          <div className="mx-auto h-[18.4rem] w-full max-w-[21.15rem] overflow-hidden">
            <div
              className={`flex h-full w-[500%] will-change-transform ${
                slideDirection ? "transition-transform duration-300 ease-out" : ""
              }`}
              style={{ transform: `translateX(${mobileTrackTranslate})` }}
            >
              {carouselReviews.map(({ review, offset }) => (
                <div
                  className="h-full w-1/5"
                  key={`${review.id}-mobile-${offset}`}
                >
                  <article className="h-full rounded-[0.45rem] border border-[#e4e4e4] bg-white px-9 py-8 shadow-[0_0.18rem_0.8rem_rgba(0,0,0,0.08)]">
                    <div className="flex items-center gap-4">
                      <span className="h-12 w-12 shrink-0 rounded-full bg-[#1c315f]" />
                      <div>
                        <div className="flex items-center gap-0.5">
                          {Array.from({ length: 5 }).map((_, index) => (
                            <Icon
                              alt=""
                              className={`h-3.5 w-3.5 object-contain ${
                                index >= review.rating ? "opacity-30" : ""
                              }`}
                              key={index}
                              name="star"
                            />
                          ))}
                        </div>
                        <p className="mt-1 text-[1rem] leading-none tracking-[0.03em] text-[#6C6C6C]">
                          {review.author}
                        </p>
                      </div>
                    </div>
                    <p className="mt-6 overflow-hidden text-[0.96rem] leading-[1.65] tracking-[0.03em] text-[#6C6C6C] [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:7]">
                      {review.quote ||
                        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque sed sollicitudin dolor, non sodales justo. Aenean eget aliquet mi."}
                    </p>
                  </article>
                </div>
              ))}
            </div>
          </div>

          <button
            aria-label="Next review"
            className="absolute right-0 top-[9.2rem] z-10 grid h-10 w-10 -translate-y-1/2 place-items-center transition hover:opacity-70"
            onClick={showNext}
            type="button"
          >
            <Icon alt="" className="h-6 w-4" name="next" />
          </button>

          <div className="mt-6 flex justify-center gap-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <button
                aria-label={`Show review ${index + 1}`}
                className={`h-2.5 w-2.5 rounded-full ${
                  activeIndex % 3 === index ? "bg-black" : "bg-[#d1d1d1]"
                }`}
                key={index}
                onClick={() => {
                  if (!slideDirection) setActiveIndex(index);
                }}
                type="button"
              />
            ))}
          </div>
        </div>

        <div className="mt-[5.4rem] hidden items-center gap-2 lg:grid lg:grid-cols-[2.5rem_1fr_2.5rem] lg:px-[2rem] xl:grid-cols-[3rem_1fr_3rem] xl:gap-4 xl:px-[4rem] 2xl:grid-cols-[4rem_1fr_4rem] 2xl:gap-5 2xl:px-[7.5rem]">
          <button
            aria-label="Previous review"
            className="hidden h-12 w-12 place-items-center justify-self-start transition hover:opacity-70 lg:grid 2xl:h-14 2xl:w-14"
            onClick={showPrevious}
            type="button"
          >
            <Icon alt="" className="h-8 w-5" name="prev" />
          </button>

          <div className="h-[14.8rem] overflow-x-clip overflow-y-visible xl:h-[15.2rem] 2xl:h-[15.8rem]">
            <div
              className={`flex h-full w-[166.666%] will-change-transform lg:gap-0 xl:gap-1 2xl:gap-3 ${
                slideDirection ? "transition-transform duration-300 ease-out" : ""
              }`}
              style={{ transform: `translateX(${trackTranslate})` }}
            >
              {carouselReviews.map(({ review, offset }) => {
                const isExpanded = expandedReviewId === review.id;
                const shouldClamp = shouldClampReview(review);
                const focusedOffset =
                  slideDirection === "next" ? 1 : slideDirection === "prev" ? -1 : 0;
                const isFocused = offset === focusedOffset;
                const showReadMore = isFocused && shouldClamp;

                return (
                  <div className="h-full w-1/5 px-1 xl:px-2 2xl:px-4" key={`${review.id}-${offset}`}>
                    <article
                      className="flex h-full flex-col overflow-hidden rounded-[0.45rem] border border-[#e4e4e4] bg-white px-4 py-4 shadow-[0_0.45rem_1.15rem_rgba(0,0,0,0.1)] transition-transform duration-300 ease-out will-change-transform xl:px-5 xl:py-5 2xl:px-7 2xl:py-6"
                      style={{
                        transform: `scale(${reviewCardScale(offset)})`,
                      }}
                    >
                      <div className="flex items-center gap-3 2xl:gap-4">
                        <span className="h-10 w-10 shrink-0 rounded-full bg-[#1c315f] 2xl:h-12 2xl:w-12" />
                        <div>
                          <div className="flex items-center gap-0.5">
                            {Array.from({ length: 5 }).map((_, index) => (
                              <Icon
                                alt=""
                                className={`h-3 w-3 object-contain 2xl:h-3.5 2xl:w-3.5 ${
                                  index >= review.rating ? "opacity-30" : ""
                                }`}
                                key={index}
                                name="star"
                              />
                            ))}
                          </div>
                          <p className="mt-1 text-[0.95rem] leading-none tracking-[0.03em] text-[#6C6C6C] 2xl:text-[1rem]">
                            {review.author}
                          </p>
                        </div>
                      </div>
                      <p
                        className={`mt-4 min-h-0 text-[0.86rem] leading-[1.4] tracking-[0.03em] text-[#6C6C6C] 2xl:mt-5 2xl:text-[0.92rem] 2xl:leading-[1.5] ${
                          isExpanded && showReadMore
                            ? "overflow-y-auto pr-1"
                            : "overflow-hidden [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:5] 2xl:[-webkit-line-clamp:6]"
                        }`}
                      >
                        {reviewQuote(review)}
                      </p>
                      {showReadMore && (
                        <button
                          className="mt-2 block shrink-0 text-left text-[0.82rem] font-semibold text-[#07045c] transition hover:text-[#1713A0]"
                          onClick={() =>
                            setExpandedReviewId(isExpanded ? null : review.id)
                          }
                          type="button"
                        >
                          {isExpanded ? "show less" : "...read more"}
                        </button>
                      )}
                    </article>
                  </div>
                );
              })}
            </div>
          </div>

          <button
            aria-label="Next review"
            className="hidden h-12 w-12 place-items-center justify-self-end transition hover:opacity-70 lg:grid 2xl:h-14 2xl:w-14"
            onClick={showNext}
            type="button"
          >
            <Icon alt="" className="h-8 w-5" name="next" />
          </button>
        </div>

        <div className="mt-9 text-center md:mt-[4.9rem]">
          {reviewsError && reviews.length === 0 && (
            <p className="mb-4 text-sm text-[#8a4b2d]">{reviewsError}</p>
          )}
          <CtaButton href={ctaHref} label={ctaLabel} />
          <div className="mt-5 flex items-center justify-center gap-4">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, index) => (
                <Icon
                  alt=""
                  className="h-4 w-4 object-contain md:h-4 md:w-4"
                  key={index}
                  name="star"
                />
              ))}
            </div>
            <p className="text-[0.88rem] leading-none text-[#8b8580]">
              Over 500+ 5 Star Reviews Online
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
