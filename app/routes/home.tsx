import { useLoaderData } from "react-router";
import { AsSeenProductSection } from "~/components/landing/AsSeenProductSection";
import { ComfortSection } from "~/components/landing/ComfortSection";
import { FanReviewsSection } from "~/components/landing/FanReviewsSection";
import { FaqSection } from "~/components/landing/FaqSection";
import { FindLoveSection } from "~/components/landing/FindLoveSection";
import { ImpactSection } from "~/components/landing/ImpactSection";
import { ProductHeroSection } from "~/components/landing/ProductHeroSection";
import { StorySection } from "~/components/landing/StorySection";
import { productImagesFromProducts } from "~/components/landing/images";
import { getLandingContent } from "~/lib/landing-cms.server";
import { getReviews } from "~/lib/reviews.server";
import { shopifyFetch } from "~/lib/shopify.server";

type Product = {
  title: string;
  handle: string;
  description?: string;
  featuredImage?: {
    url: string;
    altText?: string | null;
  } | null;
  images?: {
    nodes: Array<{
      url: string;
      altText?: string | null;
    }>;
  };
  priceRange?: {
    minVariantPrice: {
      amount: string;
      currencyCode: string;
    };
  };
  variants?: {
    nodes: Array<{
      id: string;
      title: string;
      availableForSale: boolean;
      price: {
        amount: string;
        currencyCode: string;
      };
    }>;
  };
};

type ProductsQuery = {
  products: {
    nodes: Product[];
  };
};

export async function loader() {
  const productsPromise = shopifyFetch<ProductsQuery>({
    query: `
    query {
      products(first: 5) {
        nodes {
          title
          handle
          description
          featuredImage {
            url
            altText
          }
          images(first: 6) {
            nodes {
              url
              altText
            }
          }
          priceRange {
            minVariantPrice {
              amount
              currencyCode
            }
          }
          variants(first: 12) {
            nodes {
              id
              title
              availableForSale
              price {
                amount
                currencyCode
              }
            }
          }
        }
      }
    }
  `,
  }).then(
    (data) => ({ productsData: data, productsError: null }),
    (error: unknown) => {
      console.warn("Shopify products fallback:", error);

      return {
        productsData: { products: { nodes: [] } },
        productsError:
          error instanceof Error
            ? error.message
            : "Products could not be loaded from Shopify",
      };
    }
  );

  const reviewsPromise = getReviews().then(
    (reviews) => ({ reviews, reviewsError: null }),
    (error: unknown) => ({
      reviews: [],
      reviewsError:
        error instanceof Error
          ? error.message
          : "Reviews could not be loaded from Shopify",
    })
  );
  const landingContentPromise = getLandingContent();

  const [productResult, reviewsData, landingContent] = await Promise.all([
    productsPromise,
    reviewsPromise,
    landingContentPromise,
  ]);

  return {
    landingContent,
    products: productResult.productsData.products.nodes,
    product: productResult.productsData.products.nodes[0] ?? null,
    productsError: productResult.productsError,
    ...reviewsData,
  };
}

export default function Home() {
  const { landingContent, product, products, reviews, reviewsError } =
    useLoaderData<typeof loader>();
  const productImages = productImagesFromProducts(products);

  return (
    <main className="min-h-screen bg-[#f7f4ef] text-[#222222]">
      <ProductHeroSection
        content={landingContent.hero}
        productImages={productImages}
        product={product ?? undefined}
        reviews={reviews}
      />
      <AsSeenProductSection
        content={landingContent.asSeen}
        homeContent={landingContent.home}
        products={products}
      />
      <StorySection
        content={landingContent.story}
        productImages={productImages}
      />
      <ComfortSection content={landingContent.comfort} />
      <FanReviewsSection
        content={landingContent.reviews}
        productImages={productImages}
        reviews={reviews}
        reviewsError={reviewsError}
      />
      <FaqSection content={landingContent.faq} productImages={productImages} />
      <ImpactSection content={landingContent.impact} />
      <FindLoveSection
        content={landingContent.findLove}
        productImages={productImages}
      />
    </main>
  );
}
