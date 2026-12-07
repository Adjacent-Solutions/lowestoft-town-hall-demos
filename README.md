# Lowestoft Town Hall bid demos

Two comparable public sites for the Adjacent Solutions Ltd tender response.

Bid documents: [lowestoft-town-hall-bid](https://github.com/Adjacent-Solutions/lowestoft-town-hall-bid).

| Demo | Path | Purpose |
|------|------|---------|
| 1 · Heritage & venue | `/heritage` | Brand-led venue pages, accessibility, hire enquiry, NLHF strip |
| 2 · Events & booking | `/events` | Events list, ticket enquiry, volunteer CMS at `/events/edit` |

Colours and fonts match [lowestofttowncouncil.gov.uk](https://lowestofttowncouncil.gov.uk/):

- Burgundy `#9e0b0f`
- Deep navy `#00355f`
- Teal `#00607b`
- Soft blue `#7ca9c3`
- Petrol `#27565f`
- Cream `#f7e4ab`
- Gabarito (headlines) + Roboto (body)

## Run locally

```bash
cd demos
npm run dev
```

Open http://localhost:3000

## Deploy

Deploy the `demos` folder to Vercel or Cloudflare Pages, then put the public URLs into the proposal:

- Demo 1: `https://YOUR_DOMAIN/heritage`
- Demo 2: `https://YOUR_DOMAIN/events`
