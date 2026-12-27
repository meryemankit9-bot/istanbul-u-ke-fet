import { createFileRoute } from "@tanstack/react-router";
import { CalendarDays, MapPin } from "lucide-react";

import { PageHero } from "@/components/page-hero";
import { landmarks } from "@/lib/content";
import { images } from "@/lib/images";

export const Route = createFileRoute("/tarihi-istanbul")({
  head: () => ({
    meta: [
      { title: "Tarihi İstanbul | İstanbul'u Keşfet" },
      {
        name: "description",
        content:
          "Ayasofya, Galata Kulesi, Kız Kulesi, Topkapı Sarayı ve Yerebatan Sarnıcı'nı fotoğraflarla tanı.",
      },
      { property: "og:title", content: "Tarihi İstanbul | İstanbul'u Keşfet" },
      {
        property: "og:description",
        content:
          "Ayasofya, Galata Kulesi, Kız Kulesi, Topkapı Sarayı ve Yerebatan Sarnıcı'nı fotoğraflarla tanı.",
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
        eyebrow="Tarihi İstanbul"
        title="Yüzyılların izini süren beş simge yapı"
        description="Bizans'tan Osmanlı'ya uzanan bir zaman yolculuğu. Her yapının hikâyesini ve ilginç bilgilerini keşfet."
        image={images.topkapi}
      />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 sm:py-20">
        {landmarks.map((l, i) => (
          <article
            key={l.id}
            className="grid overflow-hidden rounded-3xl bg-card shadow-card md:grid-cols-2"
          >
            <img
              src={images[l.image]}
              alt={l.name}
              loading="lazy"
              className={`h-64 w-full object-cover md:h-full md:max-h-[30rem] ${i % 2 === 1 ? "md:order-2" : ""}`}
            />
            <div className="p-6 sm:p-10">
              <div className="flex flex-wrap gap-2 text-xs font-semibold">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-sun-soft px-3 py-1 text-sun-foreground">
                  <CalendarDays className="size-3.5" aria-hidden /> {l.era}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-accent-foreground">
                  <MapPin className="size-3.5" aria-hidden /> {l.location}
                </span>
              </div>
              <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">{l.name}</h2>
              <p className="mt-3 text-muted-foreground">{l.summary}</p>
              <ul className="mt-5 grid gap-2 text-sm">
                {l.facts.map((f) => (
                  <li key={f} className="flex gap-2">
                    <span className="mt-1.5 size-2 shrink-0 rounded-full bg-sun" aria-hidden />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
