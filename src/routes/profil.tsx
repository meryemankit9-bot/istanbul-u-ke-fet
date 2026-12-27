import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/use-auth";
import { signOut, updateName } from "@/lib/local-store";

export const Route = createFileRoute("/profil")({
  head: () => ({
    meta: [
      { title: "Profilim | İstanbul'u Keşfet" },
      { name: "description", content: "Hesap bilgilerin ve yarışma puanların." },
      { property: "og:title", content: "Profilim | İstanbul'u Keşfet" },
      { property: "og:description", content: "Hesap bilgilerin ve yarışma puanların." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

const dateFmt = new Intl.DateTimeFormat("tr-TR", { dateStyle: "long" });

function Page() {
  const { user, ready, store } = useAuth();
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);

  if (!ready) return <div className="min-h-[50vh]" />;

  if (!user) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center">
        <h1 className="text-3xl font-extrabold">Profilini görmek için giriş yap</h1>
        <div className="mt-6 flex justify-center gap-3">
          <Button asChild className="h-11 rounded-full px-6">
            <Link to="/giris">Giriş Yap</Link>
          </Button>
          <Button
            asChild
            className="h-11 rounded-full bg-sun px-6 font-semibold text-sun-foreground hover:bg-sun/90"
          >
            <Link to="/kayit">Üye Ol</Link>
          </Button>
        </div>
      </div>
    );
  }

  const myScores = store.scores
    .filter((s) => s.userId === user.id)
    .sort((a, b) => b.date.localeCompare(a.date));
  const best = myScores.reduce((m, s) => Math.max(m, s.score), 0);

  const saveName = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const name = String(new FormData(e.currentTarget).get("name") ?? "").trim();
    if (name.length < 2) return toast.error("Ad en az 2 harf olmalı.");
    updateName(user.id, name);
    setEditing(false);
    toast.success("Adın güncellendi.");
  };

  return (
    <div className="mx-auto grid max-w-3xl gap-6 px-4 py-12 sm:px-6 sm:py-16">
      <section className="rounded-3xl bg-gradient-sea p-7 text-primary-foreground shadow-card sm:p-9">
        <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4">
          <span className="grid size-16 place-items-center rounded-full bg-sun font-display text-2xl font-extrabold text-sun-foreground">
            {user.name.charAt(0).toLocaleUpperCase("tr")}
          </span>
          <div className="min-w-0">
            <h1 className="truncate text-3xl font-extrabold">{user.name}</h1>
            <p className="truncate text-sm text-primary-foreground/80">{user.email}</p>
            <p className="text-xs text-primary-foreground/70">
              Üyelik: {dateFmt.format(new Date(user.createdAt))}
            </p>
          </div>
        </div>
        <dl className="mt-6 grid grid-cols-2 gap-4">
          <div className="rounded-2xl bg-primary-foreground/10 p-4">
            <dt className="text-xs text-primary-foreground/75">En yüksek puan</dt>
            <dd className="font-display text-3xl font-extrabold text-sun">{best}</dd>
          </div>
          <div className="rounded-2xl bg-primary-foreground/10 p-4">
            <dt className="text-xs text-primary-foreground/75">Tamamlanan yarışma</dt>
            <dd className="font-display text-3xl font-extrabold text-secondary">
              {myScores.length}
            </dd>
          </div>
        </dl>
      </section>

      <section className="rounded-3xl bg-card p-7 shadow-card">
        <h2 className="text-xl font-bold">Hesap</h2>
        {editing ? (
          <form
            onSubmit={saveName}
            className="mt-4 grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto_auto] sm:items-end"
          >
            <div className="grid gap-2">
              <Label htmlFor="name">Ad</Label>
              <Input
                id="name"
                name="name"
                defaultValue={user.name}
                maxLength={40}
                required
                className="h-11"
              />
            </div>
            <Button type="submit" className="h-11 rounded-full px-6">
              Kaydet
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => setEditing(false)}
              className="h-11 rounded-full px-6"
            >
              Vazgeç
            </Button>
          </form>
        ) : (
          <div className="mt-4 flex flex-wrap gap-3">
            <Button
              onClick={() => setEditing(true)}
              variant="outline"
              className="h-11 rounded-full px-6"
            >
              Adımı Değiştir
            </Button>
            <Button
              asChild
              className="h-11 rounded-full bg-sun px-6 font-semibold text-sun-foreground hover:bg-sun/90"
            >
              <Link to="/yarisma">Yarışmaya Katıl</Link>
            </Button>
            <Button
              variant="ghost"
              className="h-11 rounded-full px-6"
              onClick={() => {
                signOut();
                toast.success("Çıkış yapıldı.");
                void navigate({ to: "/" });
              }}
            >
              Çıkış Yap
            </Button>
          </div>
        )}
      </section>

      <section className="rounded-3xl bg-card p-7 shadow-card">
        <h2 className="text-xl font-bold">Puan geçmişi</h2>
        {myScores.length === 0 ? (
          <p className="mt-3 text-sm text-muted-foreground">Henüz kayıtlı puanın yok.</p>
        ) : (
          <ul className="mt-4 grid gap-2">
            {myScores.map((s) => (
              <li
                key={s.id}
                className="flex items-center justify-between rounded-xl bg-muted px-4 py-3 text-sm"
              >
                <span>
                  {dateFmt.format(new Date(s.date))} · {s.correct}/{s.total} doğru
                </span>
                <strong className="font-display text-lg">{s.score}</strong>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
