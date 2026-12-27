import { createFileRoute, Link } from "@tanstack/react-router";
import { Medal } from "lucide-react";

import { PageHero } from "@/components/page-hero";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { buildLeaderboard } from "@/lib/quiz";

export const Route = createFileRoute("/liderlik")({
  head: () => ({
    meta: [
      { title: "Liderlik Tablosu | İstanbul'u Keşfet" },
      {
        name: "description",
        content: "İstanbul bilgi yarışmasında en yüksek puanı alan kullanıcılar.",
      },
      { property: "og:title", content: "Liderlik Tablosu | İstanbul'u Keşfet" },
      {
        property: "og:description",
        content: "İstanbul bilgi yarışmasında en yüksek puanı alan kullanıcılar.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

const medal = [
  "bg-sun text-sun-foreground",
  "bg-secondary text-secondary-foreground",
  "bg-sun-soft text-sun-foreground",
];

function Page() {
  const { user, store } = useAuth();
  const rows = buildLeaderboard(store.scores, store.users);
  return (
    <>
      <PageHero
        eyebrow="Liderlik Tablosu"
        title="İstanbul'un en iyi kâşifleri"
        description="Her kullanıcı en yüksek puanıyla sıralanır. Eşitlikte puana önce ulaşan üstte yer alır."
      />
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        {rows.length === 0 ? (
          <div className="rounded-3xl bg-card p-10 text-center shadow-card">
            <Medal className="mx-auto size-12 text-sun" aria-hidden />
            <h2 className="mt-4 text-2xl font-extrabold">Tablo henüz boş</h2>
            <p className="mt-2 text-muted-foreground">
              İlk puanı sen kaydet, zirveye adını yazdır.
            </p>
            <Button
              asChild
              className="mt-6 h-11 rounded-full bg-sun px-6 font-semibold text-sun-foreground hover:bg-sun/90"
            >
              <Link to="/yarisma">Yarışmaya Başla</Link>
            </Button>
          </div>
        ) : (
          <ol className="grid gap-3">
            {rows.map((r, i) => (
              <li
                key={r.userId}
                className={`grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-2xl bg-card p-4 shadow-card ${
                  r.userId === user?.id ? "ring-2 ring-secondary" : ""
                }`}
              >
                <span
                  className={`grid size-11 place-items-center rounded-full font-display text-lg font-extrabold ${medal[i] ?? "bg-muted text-foreground"}`}
                >
                  {i + 1}
                </span>
                <div className="min-w-0">
                  <p className="truncate font-semibold">
                    {r.name}{" "}
                    {r.userId === user?.id ? <span className="text-teal-deep">(sen)</span> : null}
                  </p>
                  <p className="text-xs text-muted-foreground">{r.attempts} deneme</p>
                </div>
                <span className="font-display text-2xl font-extrabold text-primary">
                  {r.bestScore}
                </span>
              </li>
            ))}
          </ol>
        )}
      </div>
    </>
  );
}
