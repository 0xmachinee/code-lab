// Add breadcrumb and page-specific structured data without inline scripts.
const canonicalLink = document.querySelector('link[rel="canonical"]');
const currentPageLink = document.querySelector(
  '.site-nav a[aria-current="page"]',
);

if (!(canonicalLink instanceof HTMLLinkElement) || !currentPageLink) {
  console.error("Page structured data requires a canonical URL and active navigation link.");
} else {
  const pageUrl = canonicalLink.href;
  const siteUrl = `${new URL(pageUrl).origin}/`;
  const activePageName = currentPageLink.textContent.trim();
  const pagePath = new URL(pageUrl).pathname;
  const pageSchemas = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: siteUrl,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: activePageName,
          item: pageUrl,
        },
      ],
    },
  ];

  if (pagePath.endsWith("/services.html")) {
    const serviceEntries = Array.from(
      document.querySelectorAll(".service-entry"),
    ).map((entry, index) => {
      const name = entry.querySelector("h3")?.textContent.trim();
      const description = entry
        .querySelector(".service-entry-copy > p:not(.eyebrow)")
        ?.textContent.trim();

      if (!name || !description) {
        console.error("Each service entry needs a heading and description.");
        return null;
      }

      return {
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Service",
          name,
          description,
          provider: {
            "@type": "HomeAndConstructionBusiness",
            "@id": `${siteUrl}#business`,
            name: "Meridian Spaces",
          },
          areaServed: ["Lagos", "Abuja"],
        },
      };
    });

    if (serviceEntries.length) {
      pageSchemas.push({
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Interior design services from Meridian Spaces",
        itemListElement: serviceEntries.filter(Boolean),
      });
    } else {
      console.error("Services structured data requires at least one service entry.");
    }
  }

  if (pagePath.endsWith("/blog.html")) {
    const featuredArticle = document.querySelector(".journal-card-featured");
    const headline = featuredArticle
      ?.querySelector("h2")
      ?.textContent.trim();
    const description = featuredArticle
      ?.querySelector(".journal-card-copy > p:not(.journal-tag)")
      ?.textContent.trim();
    const imagePath = featuredArticle
      ?.querySelector("img")
      ?.getAttribute("src");

    if (headline && description && imagePath) {
      pageSchemas.push({
        "@context": "https://schema.org",
        "@type": "Article",
        "@id": `${pageUrl}#featured-article`,
        mainEntityOfPage: pageUrl,
        headline,
        description,
        image: new URL(imagePath, pageUrl).href,
        publisher: {
          "@type": "Organization",
          name: "Meridian Spaces",
          url: siteUrl,
        },
      });
    } else {
      console.error("Blog structured data requires a featured article with an image.");
    }
  }

  pageSchemas.forEach((schema) => {
    const schemaScript = document.createElement("script");
    schemaScript.type = "application/ld+json";
    schemaScript.textContent = JSON.stringify(schema);
    document.head.appendChild(schemaScript);
  });
}
