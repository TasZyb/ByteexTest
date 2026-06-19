# Byteex Shopify Landing Page

Responsive product landing page built as a test project for Byteex. The page recreates the provided Figma design and uses Shopify as a headless CMS/source of dynamic content.

## Tech Stack

- React Router
- TypeScript
- Tailwind CSS
- Shopify Storefront API
- Shopify metaobjects for CMS-like content
- Vite

## Features

- Responsive landing page based on the Figma mockup.
- Product and lifestyle images are loaded from Shopify products.
- Reviews are loaded dynamically from Shopify metaobjects.
- Landing content can be managed through Shopify metaobjects.
- Custom reusable landing sections.
- Mobile-friendly sliders, accordions, CTA blocks, and responsive image layouts.

## Project Structure

```txt
app/
  components/landing/   Landing page sections and shared UI
  lib/                  Shopify API, CMS, and reviews helpers
  routes/home.tsx       Main page loader and page composition
docs/
  shopify-cms.md        Shopify CMS/metaobject setup notes
public/
  icons/                SVG icons used across the page
  image/                Static brand/logo assets
  fonts/                Font notes/placeholders
```

## Environment Variables

Create a `.env` file with:

```bash
SHOPIFY_STORE_DOMAIN=your-store.myshopify.com
SHOPIFY_STOREFRONT_ACCESS_TOKEN=your_storefront_token
```

The `.env` file is ignored by git.

## Development

Install dependencies:

```bash
npm install
```

Run the dev server:

```bash
npm run dev
```

Open:

```txt
http://localhost:5173
```

## Checks

Run TypeScript checks:

```bash
npm run typecheck
```

Build for production:

```bash
npm run build
```

## Notes

- Shopify product images are reused when there are not enough unique images.
- Font files are referenced in `app/app.css`, but real `.woff2` font files should be added to `public/fonts/`.
- The current local Node version may show a React Router warning if it is lower than the recommended version.

## Repository

GitHub: https://github.com/TasZyb/ByteexTest
