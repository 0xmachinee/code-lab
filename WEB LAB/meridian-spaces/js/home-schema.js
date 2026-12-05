// External HomeAndConstructionBusiness JSON-LD for the Meridian Spaces home page.
const businessSchema = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "@id": "https://meridian-spaces.vercel.app/#business",
  name: "Meridian Spaces",
  slogan: "Better Spaces, Better Living",
  url: "https://meridian-spaces.vercel.app/",
  description:
    "Thoughtful interior design for homes shaped around the way you live.",
  image: "https://meridian-spaces.vercel.app/images/home-hero.jpg",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lagos",
    addressRegion: "Lagos",
    addressCountry: "NG",
  },
  openingHours: ["Mo-Fr 09:00-17:00"],
  areaServed: [
    { "@type": "City", name: "Lagos" },
    { "@type": "City", name: "Abuja" },
  ],
};

const schemaScript = document.createElement("script");
schemaScript.type = "application/ld+json";
schemaScript.textContent = JSON.stringify(businessSchema);
document.head.appendChild(schemaScript);
