# Oconee Family Fall Festival — oconeefallfestival.com

Static site. No build step, no dependencies. Push to `main` and Vercel deploys.

```
index.html              Home
attractions/            Attractions
food/                   Food — five stands
jack-o-pot/             Jack-O-Pot raffle
quilt-raffle/           Quilt raffle
parish/                 Sacred Heart parish
visit/                  Directions + FAQ
assets/site.css         All styling
assets/nav.js           Mobile menu only
images/                 WebP, up to three widths each (-400 / -800 / -1200)
vercel.json             Redirects, security headers, cache headers
sitemap.xml robots.txt
```

## The updates you will actually make

### Posting Jack-O-Pot winners
`jack-o-pot/index.html`, in the drawing schedule. Each drawing currently shows:

```html
<p class="pending">Winners posted after the drawing.</p>
<!-- <ul class="winners"><li>Name one</li><li>Name two</li></ul> -->
```

Delete the `<p class="pending">` line, uncomment the `<ul class="winners">`, and type the
names. They render as orange chips under the date. The commented example is already
sitting there with the right number of slots for each drawing.

### Next year's dates
Search every file for `2026`, `Sept 27`, `Oct 4`, `Oct 11`, `33rd`, `Sept 20` and `Nov 8`.
They appear in page titles, meta descriptions, the home hero date stubs, every page
banner, the Jack-O-Pot schedule, the quilt drawing date, the fact strips, the FAQ answers,
the footer, and **the Event JSON-LD at the bottom of `index.html`** — that last one is the
one people forget.

### Quilt prizes and this year's quilt
`quilt-raffle/index.html`. Four `<span class="tbd">Description to come</span>` markers in
the prize boards, and one flag about the quilt photo. Remove each marker when you fill it in.

### Open items still marked
Search `class="tbd"` to find every dashed red box. Those are questions for the parish,
not design. Currently: the four quilt prize descriptions and this year's quilt photo.

## Still worth getting from the parish

- Admission price, parking, pets, rain policy (would become four more FAQ entries on `visit/`)
- The full Ticket Shack price sheet
- Quilt prize descriptions and a photo of this year's quilt
- A photo of the Jack-O-Pot drawing — that page is the only one without a photograph
- Photo releases for the identifiable children and the volunteer group photo

## Adding an image

Export WebP at 400, 800 and 1200 wide as `name-400.webp` etc., then:

```html
<img src="/images/name-800.webp"
     srcset="/images/name-400.webp 400w, /images/name-800.webp 800w, /images/name-1200.webp 1200w"
     sizes="(min-width:820px) 50vw, 94vw"
     width="800" height="533" loading="lazy" decoding="async" alt="...">
```

## Caching gotcha

`/images/` is cached for a year (immutable — safe, since new photos get new filenames).
`/assets/` is cached for a week. **`site.css` keeps the same filename when it changes**, so
after a CSS edit hard-refresh (Cmd+Shift+R) or you will keep seeing the old styling.

## Before DNS cutover

Screenshot the current DNS zone. Check the parish's MX records on oconeefallfestival.com
before repointing anything.
