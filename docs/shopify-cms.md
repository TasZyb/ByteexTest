# Shopify CMS Setup

The product page uses Shopify Products for commerce data and Shopify Metaobjects
as a lightweight CMS for editable page sections.

Dynamic product data comes from Shopify products:

```txt
title
description
featured image
gallery images
price
variants
availability
```

Required Storefront API scope:

```txt
unauthenticated_read_metaobjects
unauthenticated_read_product_listings
```

Each metaobject definition must have Storefronts access enabled.

## Main CMS Page

Create one metaobject definition:

```txt
Name: Product page
Type: landing_page
```

Create one entry with handle:

```txt
home
```

Fields:

```txt
hero_logo_text - Single line text
hero_eyebrow - Single line text
hero_title - Single line text
hero_description - Multi-line text
hero_cta_label - Single line text
hero_cta_href - Single line text
hero_image_left - File reference
hero_image_center - File reference
hero_image_right - File reference

as_seen_eyebrow - Single line text

home_eyebrow - Single line text
home_title - Single line text
home_description - Multi-line text

story_eyebrow - Single line text
story_title - Single line text
story_body - Multi-line text
story_body_secondary - Multi-line text
story_cta_label - Single line text
story_cta_href - Single line text
story_image_main - File reference
story_image_top - File reference
story_image_bottom - File reference

comfort_eyebrow - Single line text
comfort_title - Single line text
comfort_cta_label - Single line text
comfort_cta_href - Single line text

reviews_eyebrow - Single line text
reviews_title - Single line text
reviews_cta_label - Single line text
reviews_cta_href - Single line text

faq_eyebrow - Single line text
faq_title - Single line text
faq_image_main - File reference
faq_image_top - File reference
faq_image_bottom - File reference

impact_eyebrow - Single line text
impact_title - Single line text

love_eyebrow - Single line text
love_title - Single line text
love_description - Multi-line text
love_image_left - File reference
love_image_center - File reference
love_image_right - File reference
```

## Repeated Content

### Press Logos

```txt
Name: Landing logo
Type: landing_logo
```

Fields:

```txt
title - Single line text
order - Integer
```

### Benefits

```txt
Name: Landing benefit
Type: landing_benefit
```

Fields:

```txt
title - Single line text
description - Multi-line text
order - Integer
```

### Gallery Images

```txt
Name: Landing gallery image
Type: landing_gallery_image
```

Fields:

```txt
image - File reference
order - Integer
```

### Comfort Features

```txt
Name: Landing comfort feature
Type: landing_comfort_feature
```

Fields:

```txt
title - Single line text
description - Multi-line text
order - Integer
```

### FAQ

```txt
Name: Landing FAQ
Type: landing_faq
```

Fields:

```txt
question - Single line text
answer - Multi-line text
order - Integer
```

### Impact

```txt
Name: Landing impact
Type: landing_impact
```

Fields:

```txt
value - Single line text
label - Multi-line text
order - Integer
```

## Reviews

Reviews use the existing metaobject type:

```txt
Type: review
```

Fields:

```txt
author - Single line text
quote - Multi-line text
rating - Integer
role - Single line text
product - Product reference
image - File reference
```

## Notes

If a CMS entry or field is missing, the app falls back to local content in
`app/components/landing/data.ts`, so the page remains stable during setup.
