# Silicon Base Sourcing

Corporate sourcing and procurement website built with Next.js.

## Development

Install dependencies and run the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Pages

- Home
- About
- Automotive
- Machinery
- Healthcare
- Building Materials
- China Gallery
- Contact

Categories are defined in `lib/catalogue.ts` and products in
`lib/products.ts`. Web-sized photos are in `public/images/web`; what each
supplied photo shows is listed in
[`docs/photo-review.md`](./docs/photo-review.md).

## Adding a product

1. Save a web-sized photo (about 1080px wide, WebP) in `public/images/web`.
2. Copy an existing entry in `lib/products.ts` that has the same `kind`.
3. Give it a new `slug` and `reference`, and fill in only details you have
   confirmed. Empty details are not shown.

The product page, category listing, WhatsApp message and sitemap entry are
created from that entry. Leave out `price` to show "Price on request".

## Checks

```bash
npm run lint
npm run build
```

The default production site URL is `https://www.sbsourcing.com.ng`; set
`NEXT_PUBLIC_SITE_URL` to override it for deployment.
