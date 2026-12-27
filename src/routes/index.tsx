import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Landmark, MapPinned, Trophy, UtensilsCrossed } from "lucide-react";

import { Button } from "@/components/ui/button";
import { images } from "@/lib/images";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "İstanbul'u Keşfet | Şehir Keşif Platformu" },
      {
        name: "description",
        content:
          "İstanbul'un tarihini, ilçelerini ve lezzetlerini keşfet; bilgi yarışmasında puan topla.",
      },
      { property: "og:title", content: "İstanbul'u Keşfet | Şehir Keşif Platformu" },
      {
        property: "og:description",
        content:
          "İstanbul'un tarihini, ilçelerini ve lezzetlerini keşfet; bilgi yarışmasında puan topla.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const stats = [
  { value: "2", label: "kıtaya yayılan şehir" },
  { value: "39", label: "ilçe" },
  { value: "1453", label: "fetih yılı" },
  { value: "3", label: "Boğaz köprüsü" },
];

const sections = [
  {
    to: "/tarihi-istanbul",
    title: "Tarihi İstanbul",
    text: "Ayasofya'dan Yerebatan'a şehrin simge yapıları.",
    image: images.ayasofya,
    icon: Landmark,
  },
  {
    to: "/ilceler",
    title: "İstanbul'un İlçeleri",
    text: "İki yakanın öne çıkan ilçeleri ve özellikleri.",
    image: images.beyoglu,
    icon: MapPinned,
  },
  {
    to: "/lezzetler",
    title: "İstanbul'un Lezzetleri",
    text: "Balık ekmekten Kanlıca yoğurduna yöresel tatlar.",
    image: images.simit,
    icon: UtensilsCrossed,
  },
  {
    to: "/yarisma",
    title: "Bilgi Yarışması",
    text: "10 soruda İstanbul bilgini sına, puan topla.",
    image: images.galata,
    icon: Trophy,
  },
] as const;

function Index() {
  return (
    <>
      <section className="relative isolate flex min-h-[calc(100svh-4rem)] items-end overflow-hidden text-primary-foreground">
        <img
          src={images.bogaz}
          alt="Gün batımında İstanbul Boğazı ve Boğaz köprüsü"
          fetchPriority="high"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-navy-deep via-navy-deep/60 to-navy-deep/20" />
        <div className="mx-auto w-full max-w-7xl px-4 pb-14 pt-24 sm:px-6 sm:pb-20">
          <p className="animate-rise inline-flex rounded-full bg-sun px-3 py-1 text-xs font-bold uppercase tracking-widest text-sun-foreground">
            İki kıta, tek şehir
          </p>
          <h1 className="animate-rise mt-5 max-w-4xl text-5xl font-extrabold leading-[1.02] sm:text-7xl">
            İstanbul'u Keşfetmeye <span className="text-gradient-sun">Hazır mısın?</span>
          </h1>
          <p className="animate-rise mt-6 max-w-2xl text-lg text-primary-foreground/85">
            Tarihi yapıları, ilçeleri ve sokak lezzetleriyle İstanbul'u öğren; bilgi yarışmasında
            kendini dene ve liderlik tablosuna adını yazdır.
          </p>
          <div className="animate-rise mt-8 flex flex-wrap gap-3">
            <Button
              asChild
              size="lg"
              className="h-12 rounded-full bg-sun px-7 text-base font-semibold text-sun-foreground shadow-glow hover:bg-sun/90"
            >
              <Link to="/tarihi-istanbul">
                Keşfe Başla <ArrowRight />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              className="h-12 rounded-full bg-secondary px-7 text-base font-semibold text-secondary-foreground hover:bg-secondary/90"
            >
              <Link to="/yarisma">Yarışmaya Katıl</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-gradient-sea text-primary-foreground">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-10 sm:px-6 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label}>
              <dd className="font-display text-4xl font-extrabold text-sun sm:text-5xl">
                {s.value}
              </dd>
              <dt className="mt-1 text-sm text-primary-foreground/80">{s.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
        <h2 className="max-w-2xl text-3xl font-extrabold sm:text-5xl">
          Nereden başlamak istersin?
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {sections.map((s) => (
            <Link
              key={s.to}
              to={s.to}
              className="group relative isolate flex min-h-72 flex-col justify-end overflow-hidden rounded-3xl p-6 text-primary-foreground shadow-card"
            >
              <img
                src={s.image}
                alt=""
                loading="lazy"
                className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 -z-10 bg-linear-to-t from-navy-deep/95 via-navy-deep/40 to-transparent" />
              <span className="grid size-11 place-items-center rounded-2xl bg-secondary text-secondary-foreground">
                <s.icon className="size-5" aria-hidden />
              </span>
              <h3 className="mt-4 text-2xl font-bold">{s.title}</h3>
              <p className="mt-1 text-sm text-primary-foreground/85">{s.text}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-sun">
                İncele{" "}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
