# JKC

The product portfolio of Jaden Cheong, merchandised like a fashion store. Each project is a "product": a decision, built and shipped.

- **Shop:** every project, filterable by category (Outerwear, Tops, Bottoms, Knitwear, Accessories, Archive) and Lookbook.
- **Product pages:** the headline result is the price tag; the case study lives in Details, Composition, Sizing and Care.
- **Lookbook:** personal stories mixed into the grid.

## How the categories map to work

| Category | Meaning |
| --- | --- |
| Outerwear | Flagship case studies |
| Tops | Growth and experiments |
| Bottoms | Strategy and analysis |
| Knitwear | Built by hand |
| Accessories | Frameworks and writing |
| Archive | Final sale: experiments that failed, and what they taught |

## Adding things

- **A product:** add an entry to `src/content/products.ts`.
- **A look:** add photos to `public/lookbook/` and an entry to `src/content/looks.ts`.

## Run it

```bash
npm install
npm run dev   # http://localhost:3000
```

Built with Next.js, TypeScript and Tailwind CSS. Hosted on Vercel.

See [`docs/PRD.md`](docs/PRD.md) for what the site is for and [`docs/DECISIONS.md`](docs/DECISIONS.md) for why it's built this way.
