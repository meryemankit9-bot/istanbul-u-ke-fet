import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { PageHero } from "@/components/page-hero";
import { Button } from "@/components/ui/button";
import { districts } from "@/lib/content";
import { images } from "@/lib/images";

export const Route = createFileRoute("/ilceler")({
  head: () => ({
    meta: [
      { title: "İstanbul'un İlçeleri | İstanbul'u Keşfet" },
      {
        name: "description",
        content:
          "Fatih, Beyoğlu, Kadıköy, Üsküdar ve diğer önemli İstanbul ilçelerini özellikleriyle tanı.",
      },
      { property: "og:title", content: "İstanbul'un İlçeleri | İstanbul'u Keşfet" },
      {
        property: "og:description",
        content:
          "Fatih, Beyoğlu, Kadıköy, Üsküdar ve diğer önemli İstanbul ilçelerini özellikleriyle tanı.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

const filters = ["Tümü", "Avrupa Yakası", "Anadolu Yakası"] as const;

function Page() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("Tümü");
  const list = districts.filter((d) => filter === "Tümü" || d.side === filter);
  return (
    <>
      <PageHero
        eyebrow="İlçeler"
        title="İki yakada, birbirinden farklı dünyalar"
        description="İstanbul 39 ilçeden oluşur. İşte her birinin kendine özgü ruhu olan, mutlaka tanıman gereken ilçeler."
        image={images.besiktas}
      />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Yakaya göre filtrele">
          {filters.map((f) => (
            <Button
              key={f}
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              variant={filter === f ? "default" : "outline"}
              className="rounded-full"
            >
              {f}
            </Button>
          ))}
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((d) => (
            <article
              key={d.id}
              className="flex flex-col overflow-hidden rounded-3xl bg-card shadow-card"
            >
              <div className="relative">
                <img
                  src={images[d.image]}
                  alt={d.name}
                  loading="lazy"
                  className="h-52 w-full object-cover"
                />
                <span className="absolute left-4 top-4 rounded-full bg-navy-deep/85 px-3 py-1 text-xs font-semibold text-primary-foreground">
                  {d.side}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-bold uppercase tracking-widest text-teal-deep">
                  {d.tagline}
                </p>
                <h2 className="mt-1 text-2xl font-extrabold">{d.name}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{d.description}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {d.highlights.map((h) => (
                    <li
                      key={h}
                      className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground"
                    >
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
