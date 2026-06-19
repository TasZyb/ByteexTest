export type LandingProduct = {
  title: string;
  handle: string;
  description?: string;
  featuredImage?: {
    url: string;
    altText?: string | null;
  } | null;
  images?: {
    nodes: ImageContent[];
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

export type LandingReview = {
  id: string;
  author: string;
  quote: string;
  rating: number;
  role?: string;
  product?: {
    title: string;
    handle: string;
  };
  image?: {
    url: string;
    altText?: string | null;
  };
};

export type ImageContent = {
  url: string;
  altText?: string | null;
};

export type TextCard = {
  title: string;
  description: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type ImpactItem = {
  value: string;
  label: string;
};

export type LandingPageContent = {
  hero: {
    logoText: string;
    eyebrow: string;
    title: string;
    description: string;
    ctaLabel: string;
    ctaHref: string;
    images: [ImageContent, ImageContent, ImageContent];
  };
  asSeen: {
    eyebrow: string;
    logos: string[];
  };
  home: {
    eyebrow: string;
    title: string;
    description: string;
    benefits: TextCard[];
    galleryImages: ImageContent[];
  };
  story: {
    eyebrow: string;
    title: string;
    body: string;
    bodySecondary: string;
    ctaLabel: string;
    ctaHref: string;
    images: [ImageContent, ImageContent, ImageContent];
  };
  comfort: {
    eyebrow: string;
    title: string;
    ctaLabel: string;
    ctaHref: string;
    features: TextCard[];
  };
  reviews: {
    eyebrow: string;
    title: string;
    ctaLabel: string;
    ctaHref: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    items: FaqItem[];
    images: [ImageContent, ImageContent, ImageContent];
  };
  impact: {
    eyebrow: string;
    title: string;
    items: ImpactItem[];
  };
  findLove: {
    eyebrow: string;
    title: string;
    description: string;
    images: [ImageContent, ImageContent, ImageContent];
  };
};
