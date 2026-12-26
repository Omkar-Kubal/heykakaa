# HeyKakaa site

Next.js creator site for `www.heykakaa.com`. It includes Home, a page for each Android app, the Rooko build series, About, Contact, and Firebase Analytics page views.

## Run locally

```powershell
npm ci
npm run dev -- --port 3000
```

Open `http://localhost:3000/`.

## Firebase Analytics

The website uses Firebase project `heykakaa-web-2026` and web app
`1:210496759471:web:839e34a206dd61e08c165a`. Set these public Firebase values
in `.env.local` for local use and in the production deployment environment:

```text
NEXT_PUBLIC_FIREBASE_API_KEY
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
NEXT_PUBLIC_FIREBASE_PROJECT_ID
NEXT_PUBLIC_FIREBASE_APP_ID
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID
```

The application logs one `page_view` for each page load or App Router path
change and a `google_play_click` for app listing clicks. Page and click events
omit query strings and do not log email addresses. The public site footer
discloses visit measurement.

## Build Log publishing

Add `content/build-log/introduction.md` or `content/build-log/day-NN.md` using
the templates in `content/build-log/README.md`. Keep each entry as `draft`
until its text, date, links, and images are approved; change the status to
`published` to include it in the index, sitemap, metadata, and static article
route. `/day-1` and the old `/build-log/day-1` address redirect to
`/build-log/introduction`; other short `/day-N` redirects point to
`/build-log/day-N`.

## Source and assets

- `lib/android-apps.ts`: everything on the app pages. Update it with each Google Play release. When Hard as Rock goes live, set its `playUrl`, `privacyUrl`, `status`, `price` and first release.
- `lib/series.ts`: the build series videos.
- `app/site.css`: all styles.
- `public/apps`, `public/videos`, `public/series`: app pictures, videos and video covers.

## Search visibility

Search and crawl metadata is defined in the App Router pages. Submit the
published sitemap in Google Search Console and follow
[`docs/seo/search-console.md`](docs/seo/search-console.md) to check indexing
and record query and page performance. Share images are drawn at build time by the
`opengraph-image.tsx` files.
