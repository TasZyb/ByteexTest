type ShopifyGraphqlResponse<TData> = {
  data?: TData;
  errors?: Array<{ message: string }>;
};

type ShopifyFetchOptions = {
  query: string;
  variables?: Record<string, unknown>;
};

export async function shopifyFetch<TData>({
  query,
  variables,
}: ShopifyFetchOptions): Promise<TData> {
  const storeDomain = process.env.SHOPIFY_STORE_DOMAIN;
  const storefrontAccessToken = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN;

  if (!storeDomain) {
    throw new Error("Missing SHOPIFY_STORE_DOMAIN in .env");
  }

  if (!storefrontAccessToken) {
    throw new Error("Missing SHOPIFY_STOREFRONT_ACCESS_TOKEN in .env");
  }

  const domain = storeDomain.replace(/^https?:\/\//, "").replace(/\/$/, "");

  const response = await fetch(`https://${domain}/api/2026-04/graphql.json`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": storefrontAccessToken,
    },
    body: JSON.stringify({ query, variables }),
  });

  const json = (await response.json()) as ShopifyGraphqlResponse<TData>;

  if (!response.ok) {
    throw new Error(
      `Shopify request failed: ${response.status} ${response.statusText}`
    );
  }

  if (json.errors?.length) {
    throw new Error(
      `Shopify GraphQL error: ${json.errors
        .map((error) => error.message)
        .join("; ")}`
    );
  }

  if (!json.data) {
    throw new Error("Shopify response did not include data");
  }

  return json.data;
}
