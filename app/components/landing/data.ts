import type { LandingPageContent, LandingReview } from "./types";

export const fallbackImages = {
  heroLeft: "",
  heroCenter: "",
  heroRight: "",
  homeOne: "",
  homeTwo: "",
  homeThree: "",
  storyMain: "",
  storySmallOne: "",
  storySmallTwo: "",
  faqMain: "",
  faqSmallOne: "",
  faqSmallTwo: "",
  loveLeft: "",
  loveCenter: "",
  loveRight: "",
};

const image = (url: string, altText: string) => ({ url, altText });

export const logoCloud = [
  "ECO-STYLIST",
  "Canadian Living",
  "Jillian Harris",
  "The Eco Hub",
  "Trendhunter",
];

export const productSlides = [
  fallbackImages.homeOne,
  fallbackImages.homeTwo,
  fallbackImages.homeThree,
  fallbackImages.heroCenter,
];

export const benefits = [
  {
    title: "Ethically sourced.",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce lobortis sapien facilisis tincidunt pellentesque.",
  },
  {
    title: "Responsibly made.",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce lobortis sapien facilisis tincidunt pellentesque.",
  },
  {
    title: "Made for living in.",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce lobortis sapien facilisis tincidunt pellentesque.",
  },
  {
    title: "Unimaginably comfortable.",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce lobortis sapien facilisis tincidunt pellentesque.",
  },
];

export const comfortFeatures = [
  {
    title: "Fast delivery",
    description: "Orders are packed quickly and shipped with reliable tracking.",
  },
  {
    title: "Easy styling",
    description: "Build a full outfit from simple layers, colors, and textures.",
  },
  {
    title: "Flexible returns",
    description: "Try it at home and return pieces that do not feel just right.",
  },
];

export const fallbackReviews: LandingReview[] = [
  {
    id: "fallback-review-1",
    author: "Mia Carter",
    role: "Verified buyer",
    rating: 5,
    quote:
      "The fabric feels premium but still relaxed. I keep reaching for it every weekend.",
  },
  {
    id: "fallback-review-2",
    author: "Nora Evans",
    role: "Homewear fan",
    rating: 5,
    quote:
      "It looks considered without feeling fussy. Exactly the kind of comfort I wanted.",
  },
  {
    id: "fallback-review-3",
    author: "Amelia Stone",
    role: "Repeat customer",
    rating: 5,
    quote:
      "The pieces wash beautifully, and the colors make getting dressed feel easy.",
  },
];

export const faqItems = [
  {
    question: "How do I choose the right size?",
    answer:
      "Each product page includes a size guide. If you prefer a relaxed fit, choose your usual size; for a closer fit, size down.",
  },
  {
    question: "Can I customize my outfit?",
    answer:
      "Yes. The landing flow is designed to guide shoppers toward combinations by fabric, color, and comfort preference.",
  },
  {
    question: "How should I wash the pieces?",
    answer:
      "Most styles are machine washable on a cold gentle cycle. Air drying helps preserve fabric softness and shape.",
  },
  {
    question: "Where are reviews managed?",
    answer:
      "Reviews are managed in Shopify as metaobjects, so the site can update without code changes.",
  },
];

export const impactItems = [
  {
    value: "42%",
    label: "lower packaging waste through recyclable mailers",
  },
  {
    value: "18k",
    label: "liters of water saved through mindful fabric choices",
  },
  {
    value: "3x",
    label: "longer wear targets for everyday essentials",
  },
];

export const fallbackLandingContent: LandingPageContent = {
  hero: {
    logoText: "BYTEEX",
    eyebrow: "Beautiful, comfortable loungewear",
    title: "Don't apologize for being comfortable.",
    description:
      "Beautiful, comfortable loungewear for day or night.",
    ctaLabel: "Customize Your Outfit",
    ctaHref: "#customize",
    images: [
      image(fallbackImages.heroLeft, "Neutral outfit detail"),
      image(fallbackImages.heroCenter, "Model wearing comfortable outfit"),
      image(fallbackImages.heroRight, "Relaxed homewear styling"),
    ],
  },
  asSeen: {
    eyebrow: "as seen in",
    logos: logoCloud,
  },
  home: {
    eyebrow: "Home collection",
    title: "Loungewear you can be proud of.",
    description: "",
    benefits,
    galleryImages: productSlides.map((slide) =>
      image(slide, "Homewear gallery image")
    ),
  },
  story: {
    eyebrow: "Our story",
    title: "Designed for the quiet luxury of everyday comfort.",
    body:
      "We focus on the pieces people actually live in: soft layers, easy sets, and tactile essentials that move between home, errands, and slow weekends without asking for a full wardrobe change.",
    bodySecondary:
      "The Shopify layer keeps the experience flexible: products, reviews, and future personalization can change as the store grows.",
    ctaLabel: "Read customer stories",
    ctaHref: "#reviews",
    images: [
      image(fallbackImages.storyMain, "Main lifestyle story"),
      image(fallbackImages.storySmallOne, "Fabric detail"),
      image(fallbackImages.storySmallTwo, "Folded clothes"),
    ],
  },
  comfort: {
    eyebrow: "Comfort made easy",
    title: "Everything shoppers need to choose faster.",
    ctaLabel: "Customize Your Outfit",
    ctaHref: "#love",
    features: comfortFeatures,
  },
  reviews: {
    eyebrow: "What are our fans saying?",
    title: "Real notes from people living in the pieces.",
    ctaLabel: "Explore comfort questions",
    ctaHref: "#faq",
  },
  faq: {
    eyebrow: "Frequently asked questions",
    title: "Good answers before checkout.",
    items: faqItems,
    images: [
      image(fallbackImages.faqMain, "FAQ main style"),
      image(fallbackImages.faqSmallOne, "Outfit corner"),
      image(fallbackImages.faqSmallTwo, "Soft textile corner"),
    ],
  },
  impact: {
    eyebrow: "Our total green impact",
    title: "Small choices that add up across every order.",
    items: impactItems,
  },
  findLove: {
    eyebrow: "Find something you love",
    title:
      "Start with one piece and build the outfit around how you want to feel.",
    description:
      "Use the landing experience to guide shoppers from inspiration to a personalized outfit, then let Shopify handle the product truth behind the scenes.",
    images: [
      image(fallbackImages.loveLeft, "Left outfit inspiration"),
      image(fallbackImages.loveCenter, "Main outfit inspiration"),
      image(fallbackImages.loveRight, "Right outfit inspiration"),
    ],
  },
};
