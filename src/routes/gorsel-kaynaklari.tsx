import { createFileRoute } from "@tanstack/react-router";

import { PageHero } from "@/components/page-hero";
import { imageCredits } from "@/lib/images";

export const Route = createFileRoute("/gorsel-kaynaklari")({
  head: () => ({
    meta: [
      { title: "Görsel Kaynakları | İstanbul'u Keşfet" },
      {
        name: "description",
        content: "Sitede kullanılan İstanbul fotoğraflarının yazar ve lisans bilgileri.",
      },
      { property: "og:title", content: "Görsel Kaynakları | İstanbul'u Keşfet" },
      {
        property: "og:description",
        content: "Sitede kullanılan İstanbul fotoğraflarının yazar ve lisans bilgileri.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero
        eyebrow="Görsel Kaynakları"
        title="Fotoğrafların sahipleri"
        description="Sitedeki tüm fotoğraflar Wikimedia Commons'tan alınmış, boyutları küçültülmüştür."
      />
      <ul className="mx-auto grid max-w-3xl gap-2 px-4 py-12 text-sm sm:px-6">
        {imageCredits.map((c) => (
          <li key={c.key} className="rounded-xl bg-card px-4 py-3 shadow-card">
            <a
              href={c.url}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-teal-deep underline"
            >
              {c.key}
            </a>{" "}
            · {c.author} · {c.license}
          </li>
        ))}
      </ul>
    </>
  );
}
