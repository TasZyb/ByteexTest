import { shopifyFetch } from "~/lib/shopify.server";

export type Review = {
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

type ReviewField = {
  key: string;
  value: string | null;
  reference: null | {
    __typename: string;
    title?: string;
    handle?: string;
    image?: {
      url: string;
      altText?: string | null;
    } | null;
  };
};

type ReviewsQuery = {
  metaobjects: {
    nodes: Array<{
      id: string;
      handle: string;
      fields: ReviewField[];
    }>;
  };
};

const REVIEWS_QUERY = `
  query Reviews($type: String!, $first: Int!) {
    metaobjects(type: $type, first: $first, sortKey: "updated_at", reverse: true) {
      nodes {
        id
        handle
        fields {
          key
          value
          reference {
            __typename
            ... on Product {
              title
              handle
            }
            ... on MediaImage {
              image {
                url
                altText
              }
            }
          }
        }
      }
    }
  }
`;

export async function getReviews() {
  const data = await shopifyFetch<ReviewsQuery>({
    query: REVIEWS_QUERY,
    variables: {
      type: process.env.SHOPIFY_REVIEWS_METAOBJECT_TYPE ?? "review",
      first: 6,
    },
  });

  return data.metaobjects.nodes
    .map((metaobject) => normalizeReview(metaobject))
    .filter((review): review is Review => review !== null);
}

function normalizeReview(
  metaobject: ReviewsQuery["metaobjects"]["nodes"][number]
): Review | null {
  const fields = new Map(metaobject.fields.map((field) => [field.key, field]));

  const quote = getText(fields, ["quote", "review", "body", "text", "content"]);

  if (!quote) {
    return null;
  }

  const author = getText(fields, ["author", "name", "customer"]) ?? "Customer";
  const role = getText(fields, ["role", "subtitle", "location"]);
  const ratingValue = getText(fields, ["rating", "stars"]);
  const productField = getField(fields, ["product"]);
  const imageField = getField(fields, ["image", "avatar", "photo"]);

  return {
    id: metaobject.id,
    author,
    quote,
    role,
    rating: normalizeRating(ratingValue),
    product:
      productField?.reference?.__typename === "Product" &&
      productField.reference.title &&
      productField.reference.handle
        ? {
            title: productField.reference.title,
            handle: productField.reference.handle,
          }
        : undefined,
    image:
      imageField?.reference?.__typename === "MediaImage" &&
      imageField.reference.image
        ? imageField.reference.image
        : undefined,
  };
}

function getText(fields: Map<string, ReviewField>, keys: string[]) {
  return getField(fields, keys)?.value?.trim() || undefined;
}

function getField(fields: Map<string, ReviewField>, keys: string[]) {
  return keys.map((key) => fields.get(key)).find(Boolean);
}

function normalizeRating(value?: string) {
  const rating = Number(value);

  if (!Number.isFinite(rating)) {
    return 5;
  }

  return Math.min(Math.max(Math.round(rating), 1), 5);
}
