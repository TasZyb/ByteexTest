import { fallbackLandingContent } from "~/components/landing/data";
import type {
  FaqItem,
  ImageContent,
  ImpactItem,
  LandingPageContent,
  TextCard,
} from "~/components/landing/types";
import { shopifyFetch } from "~/lib/shopify.server";

type MetaobjectField = {
  key: string;
  value: string | null;
  reference: null | {
    __typename: string;
    image?: ImageContent | null;
  };
};

type MetaobjectNode = {
  id: string;
  handle: string;
  fields: MetaobjectField[];
};

type LandingCmsQuery = {
  page: MetaobjectNode | null;
  logos: { nodes: MetaobjectNode[] };
  benefits: { nodes: MetaobjectNode[] };
  galleryImages: { nodes: MetaobjectNode[] };
  comfortFeatures: { nodes: MetaobjectNode[] };
  faqs: { nodes: MetaobjectNode[] };
  impactItems: { nodes: MetaobjectNode[] };
};

const FIELD_FRAGMENT = `
  fields {
    key
    value
    reference {
      __typename
      ... on MediaImage {
        image {
          url
          altText
        }
      }
    }
  }
`;

const LANDING_CMS_QUERY = `
  query LandingCms(
    $pageType: String!,
    $pageHandle: String!,
    $logoType: String!,
    $benefitType: String!,
    $galleryType: String!,
    $comfortType: String!,
    $faqType: String!,
    $impactType: String!
  ) {
    page: metaobject(handle: { type: $pageType, handle: $pageHandle }) {
      id
      handle
      ${FIELD_FRAGMENT}
    }
    logos: metaobjects(type: $logoType, first: 10) {
      nodes {
        id
        handle
        ${FIELD_FRAGMENT}
      }
    }
    benefits: metaobjects(type: $benefitType, first: 10) {
      nodes {
        id
        handle
        ${FIELD_FRAGMENT}
      }
    }
    galleryImages: metaobjects(type: $galleryType, first: 10) {
      nodes {
        id
        handle
        ${FIELD_FRAGMENT}
      }
    }
    comfortFeatures: metaobjects(type: $comfortType, first: 10) {
      nodes {
        id
        handle
        ${FIELD_FRAGMENT}
      }
    }
    faqs: metaobjects(type: $faqType, first: 10) {
      nodes {
        id
        handle
        ${FIELD_FRAGMENT}
      }
    }
    impactItems: metaobjects(type: $impactType, first: 10) {
      nodes {
        id
        handle
        ${FIELD_FRAGMENT}
      }
    }
  }
`;

export async function getLandingContent(): Promise<LandingPageContent> {
  try {
    const data = await shopifyFetch<LandingCmsQuery>({
      query: LANDING_CMS_QUERY,
      variables: {
        pageType: "landing_page",
        pageHandle: "home",
        logoType: "landing_logo",
        benefitType: "landing_benefit",
        galleryType: "landing_gallery_image",
        comfortType: "landing_comfort_feature",
        faqType: "landing_faq",
        impactType: "landing_impact",
      },
    });

    return mergeLandingContent(data);
  } catch (error) {
    console.warn("Landing CMS content fallback:", error);
    return fallbackLandingContent;
  }
}

function mergeLandingContent(data: LandingCmsQuery): LandingPageContent {
  const page = fieldMap(data.page);
  const fallback = fallbackLandingContent;

  return {
    hero: {
      logoText: text(page, "hero_logo_text", fallback.hero.logoText),
      eyebrow: text(page, "hero_eyebrow", fallback.hero.eyebrow),
      title: text(page, "hero_title", fallback.hero.title),
      description: text(page, "hero_description", fallback.hero.description),
      ctaLabel: text(page, "hero_cta_label", fallback.hero.ctaLabel),
      ctaHref: text(page, "hero_cta_href", fallback.hero.ctaHref),
      images: [
        imageField(page, "hero_image_left", fallback.hero.images[0]),
        imageField(page, "hero_image_center", fallback.hero.images[1]),
        imageField(page, "hero_image_right", fallback.hero.images[2]),
      ],
    },
    asSeen: {
      eyebrow: text(page, "as_seen_eyebrow", fallback.asSeen.eyebrow),
      logos: orderedNodes(data.logos.nodes)
        .map((node) => text(fieldMap(node), "title"))
        .filter((logo): logo is string => Boolean(logo))
        .concat(fallback.asSeen.logos)
        .slice(0, 5),
    },
    home: {
      eyebrow: text(page, "home_eyebrow", fallback.home.eyebrow),
      title: text(page, "home_title", fallback.home.title),
      description: text(page, "home_description", fallback.home.description),
      benefits: cards(data.benefits.nodes, fallback.home.benefits),
      galleryImages: images(data.galleryImages.nodes, fallback.home.galleryImages),
    },
    story: {
      eyebrow: text(page, "story_eyebrow", fallback.story.eyebrow),
      title: text(page, "story_title", fallback.story.title),
      body: text(page, "story_body", fallback.story.body),
      bodySecondary: text(
        page,
        "story_body_secondary",
        fallback.story.bodySecondary
      ),
      ctaLabel: text(page, "story_cta_label", fallback.story.ctaLabel),
      ctaHref: text(page, "story_cta_href", fallback.story.ctaHref),
      images: [
        imageField(page, "story_image_main", fallback.story.images[0]),
        imageField(page, "story_image_top", fallback.story.images[1]),
        imageField(page, "story_image_bottom", fallback.story.images[2]),
      ],
    },
    comfort: {
      eyebrow: text(page, "comfort_eyebrow", fallback.comfort.eyebrow),
      title: text(page, "comfort_title", fallback.comfort.title),
      ctaLabel: text(page, "comfort_cta_label", fallback.comfort.ctaLabel),
      ctaHref: text(page, "comfort_cta_href", fallback.comfort.ctaHref),
      features: cards(data.comfortFeatures.nodes, fallback.comfort.features),
    },
    reviews: {
      eyebrow: text(page, "reviews_eyebrow", fallback.reviews.eyebrow),
      title: text(page, "reviews_title", fallback.reviews.title),
      ctaLabel: text(page, "reviews_cta_label", fallback.reviews.ctaLabel),
      ctaHref: text(page, "reviews_cta_href", fallback.reviews.ctaHref),
    },
    faq: {
      eyebrow: text(page, "faq_eyebrow", fallback.faq.eyebrow),
      title: text(page, "faq_title", fallback.faq.title),
      items: faqItems(data.faqs.nodes, fallback.faq.items),
      images: [
        imageField(page, "faq_image_main", fallback.faq.images[0]),
        imageField(page, "faq_image_top", fallback.faq.images[1]),
        imageField(page, "faq_image_bottom", fallback.faq.images[2]),
      ],
    },
    impact: {
      eyebrow: text(page, "impact_eyebrow", fallback.impact.eyebrow),
      title: text(page, "impact_title", fallback.impact.title),
      items: impacts(data.impactItems.nodes, fallback.impact.items),
    },
    findLove: {
      eyebrow: text(page, "love_eyebrow", fallback.findLove.eyebrow),
      title: text(page, "love_title", fallback.findLove.title),
      description: text(
        page,
        "love_description",
        fallback.findLove.description
      ),
      images: [
        imageField(page, "love_image_left", fallback.findLove.images[0]),
        imageField(page, "love_image_center", fallback.findLove.images[1]),
        imageField(page, "love_image_right", fallback.findLove.images[2]),
      ],
    },
  };
}

function fieldMap(metaobject: MetaobjectNode | null) {
  return new Map((metaobject?.fields ?? []).map((field) => [field.key, field]));
}

function text(fields: Map<string, MetaobjectField>, key: string): string | undefined;
function text(
  fields: Map<string, MetaobjectField>,
  key: string,
  fallback: string
): string;
function text(
  fields: Map<string, MetaobjectField>,
  key: string,
  fallback?: string
) {
  return fields.get(key)?.value?.trim() || fallback;
}

function imageField(
  fields: Map<string, MetaobjectField>,
  key: string,
  fallback: ImageContent
) {
  return fields.get(key)?.reference?.image ?? fallback;
}

function cards(nodes: MetaobjectNode[], fallback: TextCard[]) {
  const items = orderedNodes(nodes)
    .map((node) => {
      const fields = fieldMap(node);
      const title = text(fields, "title");
      const description = text(fields, "description");

      return title && description ? { title, description } : null;
    })
    .filter((item): item is TextCard => item !== null);

  return items.length > 0 ? items : fallback;
}

function images(nodes: MetaobjectNode[], fallback: ImageContent[]) {
  const items = orderedNodes(nodes)
    .map((node) => imageField(fieldMap(node), "image", fallback[0]))
    .filter(Boolean);

  return items.length > 0 ? items : fallback;
}

function faqItems(nodes: MetaobjectNode[], fallback: FaqItem[]) {
  const items = orderedNodes(nodes)
    .map((node) => {
      const fields = fieldMap(node);
      const question = text(fields, "question");
      const answer = text(fields, "answer");

      return question && answer ? { question, answer } : null;
    })
    .filter((item): item is FaqItem => item !== null);

  return items.length > 0 ? items : fallback;
}

function impacts(nodes: MetaobjectNode[], fallback: ImpactItem[]) {
  const items = orderedNodes(nodes)
    .map((node) => {
      const fields = fieldMap(node);
      const value = text(fields, "value");
      const label = text(fields, "label");

      return value && label ? { value, label } : null;
    })
    .filter((item): item is ImpactItem => item !== null);

  return items.length > 0 ? items : fallback;
}

function orderedNodes(nodes: MetaobjectNode[]) {
  return [...nodes].sort((left, right) => order(left) - order(right));
}

function order(node: MetaobjectNode) {
  return Number(text(fieldMap(node), "order", "999")) || 999;
}
