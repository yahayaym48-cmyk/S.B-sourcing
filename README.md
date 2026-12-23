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

Product categories are defined in `lib/catalogue.ts`. Optimized local website
photography is in `public/images/web`; original supplied photos are retained in
`public/images`. The photo review table is in
[`docs/photo-review.md`](./docs/photo-review.md).

## Checks

```bash
npm run lint
npm run build
```

The default production site URL is `https://sbsourcing.com.ng`; set
`NEXT_PUBLIC_SITE_URL` to override it for deployment.
