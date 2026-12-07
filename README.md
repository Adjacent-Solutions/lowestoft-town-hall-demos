# Lowestoft Town Hall bid demos

Two comparable public sites for the Adjacent Solutions Ltd tender response.

Bid documents: [lowestoft-town-hall-bid](https://github.com/Adjacent-Solutions/lowestoft-town-hall-bid).

Live site: **https://demo.adjacents.co.uk**

| Demo | Path | Live URL | Purpose |
|------|------|----------|---------|
| 1 · Heritage & venue | `/heritage` | https://demo.adjacents.co.uk/heritage | Brand-led venue pages, accessibility, hire enquiry, NLHF strip |
| 2 · Events & booking | `/events` | https://demo.adjacents.co.uk/events | Events list, ticket enquiry, volunteer CMS at [`/events/edit`](https://demo.adjacents.co.uk/events/edit) |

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

## Live deployment

Deployed on Vercel at **https://demo.adjacents.co.uk**:

- Overview: `https://demo.adjacents.co.uk`
- Demo 1 (Heritage & venue): `https://demo.adjacents.co.uk/heritage`
- Demo 2 (Events & booking): `https://demo.adjacents.co.uk/events`
- Volunteer CMS: `https://demo.adjacents.co.uk/events/edit`
