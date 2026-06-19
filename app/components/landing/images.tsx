import type { ImageContent, LandingProduct } from "./types";

export function productImagesFromProducts(products: LandingProduct[]) {
  const images = products.flatMap((product) => [
    ...(product.images?.nodes ?? []),
    ...(product.featuredImage ? [product.featuredImage] : []),
  ]);
  const uniqueImages = new Map<string, ImageContent>();

  images.forEach((image) => {
    uniqueImages.set(image.url, {
      url: image.url,
      altText: image.altText ?? productAltText(productByImage(products, image.url)),
    });
  });

  return [...uniqueImages.values()];
}

export function repeatImages(images: ImageContent[], count: number) {
  if (images.length === 0) {
    return Array.from({ length: count }, (_, index) => ({
      url: "",
      altText: `Product image ${index + 1}`,
    }));
  }

  const repeated = [...images];

  while (repeated.length < count) {
    repeated.push(...images.slice(0, count - repeated.length));
  }

  return repeated.slice(0, count);
}

export function ProductImage({
  alt,
  className,
  image,
}: {
  alt: string;
  className: string;
  image: ImageContent;
}) {
  if (!image.url) {
    return (
      <div
        aria-label={alt}
        className={`${className} grid place-items-center bg-[#f2e7d8] text-center text-xs uppercase tracking-[0.14em] text-[#8b8580]`}
        role="img"
      >
        Product image
      </div>
    );
  }

  return (
    <img
      alt={image.altText ?? alt}
      className={className}
      src={image.url}
    />
  );
}

function productByImage(products: LandingProduct[], imageUrl: string) {
  return products.find((product) =>
    [
      ...(product.images?.nodes ?? []),
      ...(product.featuredImage ? [product.featuredImage] : []),
    ].some((image) => image.url === imageUrl)
  );
}

function productAltText(product?: LandingProduct) {
  return product?.title ?? "Product image";
}
