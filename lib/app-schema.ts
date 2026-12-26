import type { AndroidApp } from "./android-apps";

const site = "https://www.heykakaa.com";

export function createAppSchema(app: AndroidApp) {
  const url = `${site}/projects/${app.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": app.id === "rock" ? ["VideoGame", "MobileApplication"] : "MobileApplication",
        name: app.name,
        description: app.seoDescription,
        applicationCategory: app.schemaCategory,
        operatingSystem: "Android",
        image: `${site}${app.icon}`,
        screenshot: app.shots.map((shot) => `${site}${shot}`),
        url,
        author: { "@type": "Person", name: "Kaka", url: site },
        ...(app.playUrl && {
          downloadUrl: app.playUrl,
          installUrl: app.playUrl,
          softwareVersion: app.releases[0].version,
          offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
        }),
      },
      {
        "@type": "FAQPage",
        mainEntity: app.faq.map(([question, answer]) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Apps", item: `${site}/projects` },
          { "@type": "ListItem", position: 2, name: app.name, item: url },
        ],
      },
    ],
  };
}
