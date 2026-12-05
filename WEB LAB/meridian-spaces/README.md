# Meridian Spaces

**Better Spaces, Better Living**

Meridian Spaces is a responsive editorial website for an interior design studio serving Lagos and Abuja. It uses HTML5, CSS3 and vanilla JavaScript; there are no frameworks or third-party image hosts. The portfolio and home project photographs are illustrative design studies, not verified client commissions.

## Pages

- `index.html` — studio introduction, services and selected design studies
- `about.html` — studio story, values, milestones and illustrative portrait
- `services.html` — design services and a four-step process
- `portfolio.html` — filterable gallery and image lightbox
- `blog.html` — featured journal article and supporting articles
- `contact.html` — enquiry form, studio details, hours and map placeholder
- `404.html` — custom not-found page; noindex and excluded from the sitemap

## Project structure

```text
meridian-spaces/
├── 404.html
├── README.md
├── about.html
├── blog.html
├── contact.html
├── images/
│   ├── favicon.svg
│   ├── *.jpg
│   └── *.webp
├── index.html
├── js/
│   ├── home-schema.js
│   ├── page-schema.js
│   └── script.js
├── portfolio.html
├── robots.txt
├── services.html
├── sitemap.xml
├── style.css
└── vercel.json
```

## Run locally

Open this directory in VS Code and use the Live Server extension, or serve these static files with:

```sh
python3 -m http.server 8000
```

Visit `http://localhost:8000`. This is static-file preview only; it does not provide the contact endpoint or Vercel response headers.

## Images

All assets are stored in `images/`. Pages use local WebP sources with JPG fallbacks, descriptive alt text and intrinsic dimensions. Content photos are lazy-loaded; the home hero is preloaded and given high fetch priority. All JPG/WebP files are under 300 KB. The favicon is `images/favicon.svg`.

When replacing a photo, update both variants and the matching `<picture>` paths. Keep page photography distinct and use assets you have permission to publish.

The sourced photos are from Unsplash and covered by the [Unsplash License](https://unsplash.com/license), which does not require attribution. The earlier home hero and three home-project photos have no retained photo-page URLs. Other recorded source URLs:

| Image(s) | Source |
| --- | --- |
| `about-studio` | [Unsplash photo](https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3) |
| `about-team-01` | [Unsplash photo](https://images.unsplash.com/photo-1580489944761-15a19d654956); illustrative portrait, not a confirmed team member |
| `services-living` | [Unsplash photo](https://images.unsplash.com/photo-1600210492493-0946911123ea) |
| `services-bedroom` | [Unsplash photo](https://images.unsplash.com/photo-1615874959474-d609969a20ed) |
| `portfolio-01` | [Unsplash photo](https://images.unsplash.com/photo-1600607687644-c7171b42498f) |
| `portfolio-02` | [Unsplash photo](https://images.unsplash.com/photo-1600121848594-d8644e57abab) |
| `portfolio-03` | [Unsplash photo](https://images.unsplash.com/photo-1618221195710-dd6b41faaea6) |
| `portfolio-04` | [Unsplash photo](https://images.unsplash.com/photo-1600607687920-4e2a09cf159d) |
| `portfolio-05` | [Unsplash photo](https://images.unsplash.com/photo-1600210491369-e753d80a41f3) |
| `portfolio-06` | [Unsplash photo](https://images.unsplash.com/photo-1617104678098-de229db51175) |
| `portfolio-07` | [Unsplash photo](https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a) |
| `portfolio-08` | [Unsplash photo](https://images.unsplash.com/photo-1600566752355-35792bedcfea) |
| `portfolio-09` | [Unsplash photo](https://images.unsplash.com/photo-1615874694520-474822394e73) |
| `blog-01` | [Unsplash photo](https://images.unsplash.com/photo-1600607687939-ce8a6c25118c) |
| `blog-02` | [Unsplash photo](https://images.unsplash.com/photo-1616486338812-3dadae4b4ace) |
| `blog-03` | [Unsplash photo](https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea) |
| `contact` | [Unsplash photo](https://images.unsplash.com/photo-1497366811353-6870744d04b2) |
| `og-cover` | [Unsplash photo](https://images.unsplash.com/photo-1600607688969-a5bfcd646154) |

`404-cover.jpg`/`.webp` and `favicon.svg` are original project artwork.

## SEO and security

- Each page has a unique title, description, canonical URL, Open Graph/Twitter metadata, one `<h1>`, theme color and referrer policy.
- `js/home-schema.js` supplies `HomeAndConstructionBusiness` data. `js/page-schema.js` supplies inner-page breadcrumbs and Service/Article data.
- `sitemap.xml` lists the six content pages; `robots.txt` points to it. The custom 404 is noindex.
- The HTML Content Security Policy uses same-origin sources. `vercel.json` adds CSP, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy` and `Permissions-Policy` response headers.
- Canonical, social and sitemap URLs currently use `https://meridian-spaces.vercel.app`; replace that origin with the final domain before launch.
- The home business schema only gives Lagos as the address locality. Confirm the public business address and actual opening hours before launch.

## Contact form and future backend

The form posts JSON to the placeholder `POST /api/contact` with `name`, `email`, `phone`, `projectType` and `message`. An empty phone value is allowed. The frontend treats any 2xx response as success and does not read a response body; non-2xx or network errors show a failure message. No backend is included, so the form cannot deliver enquiries until that endpoint exists. The CSP currently permits same-origin connections with `connect-src 'self'`.

Implement and validate the endpoint in the separate backend project. Keep credentials server-side; do not put secrets in frontend files.

## Deploy on Vercel

1. Push the repository to GitHub and import it in Vercel.
2. If deploying the whole `code-lab` repository, set the Root Directory to `WEB LAB/meridian-spaces`.
3. Deploy as a static site with no build command; keep `vercel.json` at the project root.
4. Set the production domain, then replace the provisional origin in page metadata, `js/home-schema.js`, `robots.txt` and `sitemap.xml`.
5. Test the custom 404 and deployed response headers. Connect the separately implemented `/api/contact` endpoint before accepting enquiries.

## Lighthouse in Brave

Scores have not been measured. Run the audit after deployment over HTTPS:

1. Open a page in Brave and open Developer Tools with **Ctrl+Shift+I** (Windows/Linux) or **Cmd+Option+I** (macOS).
2. Open the **Lighthouse** panel. If it is hidden, use the DevTools `»` tab overflow or DevTools menu → **More tools** → **Lighthouse**.
3. Select **Navigation** mode, choose **Mobile** or **Desktop**, and select Performance, Accessibility, Best Practices and SEO. Choose **Analyze page load**.
4. Repeat each mode three times and compare the median; review and address the reported diagnostics before recording scores.
5. Audit `/`, `/about.html`, `/services.html`, `/portfolio.html`, `/blog.html` and `/contact.html`. Test the 404 by opening a nonexistent path and confirm the server returns a not-found response.

Brave versions can differ in available DevTools panels. If Lighthouse is absent from the panel list, use a Chromium browser build that includes the Lighthouse panel; no score is claimed until an audit is actually run.
