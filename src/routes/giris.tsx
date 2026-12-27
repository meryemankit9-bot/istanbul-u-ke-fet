import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { signIn } from "@/lib/local-store";

export const Route = createFileRoute("/giris")({
  head: () => ({
    meta: [
      { title: "Giriş Yap | İstanbul'u Keşfet" },
      { name: "description", content: "Hesabına giriş yap ve puanlarını kaydet." },
      { property: "og:title", content: "Giriş Yap | İstanbul'u Keşfet" },
      { property: "og:description", content: "Hesabına giriş yap ve puanlarını kaydet." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const email = String(data.get("email") ?? "");
    const password = String(data.get("password") ?? "");
    setBusy(true);
    const result = await signIn(email, password);
    setBusy(false);
    if (!result.ok) return setError(result.error);
    toast.success("Giriş yapıldı. Hoş geldin!");
    void navigate({ to: "/profil" });
  };

  return (
    <div className="bg-gradient-sea px-4 py-14 sm:py-20">
      <div className="mx-auto max-w-md rounded-3xl bg-card p-7 shadow-card sm:p-9">
        <h1 className="text-3xl font-extrabold">Giriş Yap</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Puanlarını kaydetmek için hesabına gir.
        </p>
        <form onSubmit={onSubmit} className="mt-6 grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="email">E-posta</Label>
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              className="h-11"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">Şifre</Label>
            <Input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              className="h-11"
            />
          </div>
          {error ? (
            <p
              role="alert"
              className="rounded-xl bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive"
            >
              {error}
            </p>
          ) : null}
          <Button
            type="submit"
            disabled={busy}
            className="h-11 rounded-full bg-sun text-base font-semibold text-sun-foreground hover:bg-sun/90"
          >
            Giriş Yap
          </Button>
        </form>
        <p className="mt-5 text-center text-sm text-muted-foreground">
          Hesabın yok mu?{" "}
          <Link to="/kayit" className="font-semibold text-teal-deep underline">
            Üye ol
          </Link>
        </p>
        <p className="mt-4 rounded-xl bg-muted px-4 py-3 text-xs text-muted-foreground">
          Not: Hesaplar şimdilik yalnızca bu cihazda saklanır.
        </p>
      </div>
    </div>
  );
}
