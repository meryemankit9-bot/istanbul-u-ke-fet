import { createFileRoute } from "@tanstack/react-router";
import { MapPin } from "lucide-react";

import { PageHero } from "@/components/page-hero";
import { foods } from "@/lib/content";
import { images } from "@/lib/images";

export const Route = createFileRoute("/lezzetler")({
  head: () => ({
    meta: [
      { title: "İstanbul'un Lezzetleri | İstanbul'u Keşfet" },
      {
        name: "description",
        content:
          "Balık ekmek, simit, Kanlıca yoğurdu, Sultanahmet köftesi ve daha fazlası: İstanbul'un yöresel lezzetleri.",
      },
      { property: "og:title", content: "İstanbul'un Lezzetleri | İstanbul'u Keşfet" },
      {
        property: "og:description",
        content:
          "Balık ekmek, simit, Kanlıca yoğurdu, Sultanahmet köftesi ve daha fazlası: İstanbul'un yöresel lezzetleri.",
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
        eyebrow="Lezzetler"
        title="İstanbul'un tadına sokakta varılır"
        description="Vapur iskelesinden tarihi çarşılara, şehrin dört bir yanına yayılmış unutulmaz tatlar."
        image={images.lokum}
      />
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-14 sm:grid-cols-2 sm:px-6 sm:py-20 lg:grid-cols-3">
        {foods.map((f) => (
          <article key={f.id} className="overflow-hidden rounded-3xl bg-card shadow-card">
            <div className="relative">
              <img
                src={images[f.image]}
                alt={f.name}
                loading="lazy"
                className="h-56 w-full object-cover"
              />
              <span className="absolute left-4 top-4 rounded-full bg-sun px-3 py-1 text-xs font-bold text-sun-foreground">
                {f.category}
              </span>
            </div>
            <div className="p-6">
              <h2 className="text-2xl font-extrabold">{f.name}</h2>
              <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-teal-deep">
                <MapPin className="size-4" aria-hidden /> {f.where}
              </p>
              <p className="mt-3 text-sm text-muted-foreground">{f.description}</p>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
