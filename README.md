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
- Automobiles & Industrial Machinery: `/automotive` and `/machinery`
- Building & Construction Materials: `/building-materials` and `/furniture`
- Medical Equipment & Healthcare Technology: `/healthcare`
- Portfolio
- All Products, and one page per product
- About Us
- Contact Us

The three divisions are defined in `lib/divisions.ts`, their categories in
`lib/catalogue.ts` and products in `lib/products.ts`. The home page presents them as
three business sectors, written in `app/page.tsx`, where machinery sits with healthcare. To add equipment, add an
item to a group in `lib/catalogue.ts`; its WhatsApp link is created for it. Car brands and models are in `lib/vehicles.ts`; they are
models the company can look for, not stock.

The home and category pages use stock photos from `public/photos`. Their sources
and licences are in `lib/photos.ts` and shown at `/photo-credits`; keep a
photo's credit for as long as the photo is used. Photos from China
visits are in `public/china`; product photos are in
`public/products`. The portfolio is listed in `lib/portfolio.ts`: use only our own
photos there, and keep stock photos in its separate list. Hide number plates, and
show recognisable people only with their agreement.
Supplied originals are kept in `photo-archive`, which is not served to visitors, and are listed in
[`docs/photo-review.md`](./docs/photo-review.md).

## About Us

The text and figures are in `lib/about.ts`. Add only facts that management has
confirmed, and do not name suppliers anywhere on the site.

## Adding a product

1. Copy an existing entry in `lib/products.ts` that has the same `kind`.
2. Give it a new `slug` and `reference`, and fill in only details you have
   confirmed. Empty details are not shown.
3. Photos are optional. To add one, save it in `public/products` and list it
   under `photos`.

Search, filters and sorting appear when a list has four or more products. A
filter is shown only when the products differ on that detail.

The product page, category listing, WhatsApp message and sitemap entry are
created from that entry. Leave out `price` to show "Price on request".

## Checks

```bash
npm run lint
npm run typecheck
npm run build
npm test
```

The default production site URL is `https://www.sbsourcing.com.ng`; set
`NEXT_PUBLIC_SITE_URL` to override it for deployment.
