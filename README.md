# Oconee Family Fall Festival — oconeefallfestival.com

Static site. No build step, no dependencies. Push to `main` and Vercel deploys.

## Structure

```
index.html              Home
attractions/            Attractions
food/                   Food + the four stands
jack-o-pot/             Jack-O-Pot raffle
quilt-raffle/           Quilt raffle
parish/                 Sacred Heart parish
visit/                  Directions + FAQ
assets/site.css         All styling
assets/nav.js           Mobile menu only
images/                 WebP, three widths each (-400 / -800 / -1200)
vercel.json             Redirects from the old WordPress URLs + cache headers
sitemap.xml robots.txt
```

## The updates you will actually make

**Posting Jack-O-Pot winners** — `jack-o-pot/index.html`, the drawing schedule list.
Add the names under each drawing as they happen.

**Next year's dates** — search every file for `2026`, `Sept 27`, `Oct 4`, `Oct 11`,
`33rd` and `Nov 8`. The dates appear in: page titles, meta descriptions, the home
hero ticket stubs, every page banner, the Jack-O-Pot schedule, the quilt drawing
date, the FAQ answers, the footer, and the Event JSON-LD block at the bottom of
`index.html`. **The JSON-LD is the one people forget.**

**Quilt prizes** — `quilt-raffle/index.html`. Replace the four `<p class="tbd">`
placeholders with real descriptions.

**Anything still marked `tbd`** — those dashed red boxes are open questions for the
parish, not design. Search `class="tbd"` to find all of them. Remove the box when
you fill in the answer.

## Still open with the parish

- Admission price, parking, pets, rain policy
- The full Ticket Shack price sheet
- Quilt prize descriptions and a photo of this year's quilt
- A photo of the ice cream stand (placeholder is live on the Food page)
- Confirm the driving mileages on the Visit page
- Photo releases for the identifiable children and the volunteer group photo

## Adding an image

Export WebP at 400, 800 and 1200 wide as `name-400.webp` etc., then:

```html
<img src="/images/name-800.webp"
     srcset="/images/name-400.webp 400w, /images/name-800.webp 800w, /images/name-1200.webp 1200w"
     sizes="(min-width:820px) 50vw, 94vw"
     width="800" height="533" loading="lazy" decoding="async" alt="...">
```

## Before DNS cutover

Check the parish's MX records on oconeefallfestival.com before repointing.
