import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { signUp } from "@/lib/local-store";

export const Route = createFileRoute("/kayit")({
  head: () => ({
    meta: [
      { title: "Üye Ol | İstanbul'u Keşfet" },
      { name: "description", content: "Hesap oluştur, yarışma puanlarını kaydet." },
      { property: "og:title", content: "Üye Ol | İstanbul'u Keşfet" },
      { property: "og:description", content: "Hesap oluştur, yarışma puanlarını kaydet." },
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
    const name = String(data.get("name") ?? "").trim();
    if (name.length < 2) return setError("Lütfen en az 2 harfli bir ad gir.");
    if (password.length < 6) return setError("Şifre en az 6 karakter olmalı.");
    setBusy(true);
    const result = await signUp(name, email, password);
    setBusy(false);
    if (!result.ok) return setError(result.error);
    toast.success("Hesabın oluşturuldu. Hoş geldin!");
    void navigate({ to: "/profil" });
  };

  return (
    <div className="bg-gradient-sea px-4 py-14 sm:py-20">
      <div className="mx-auto max-w-md rounded-3xl bg-card p-7 shadow-card sm:p-9">
        <h1 className="text-3xl font-extrabold">Üye Ol</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Hesabını oluştur, yarışma puanlarını kaydet.
        </p>
        <form onSubmit={onSubmit} className="mt-6 grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="name">Ad</Label>
            <Input
              id="name"
              name="name"
              autoComplete="name"
              required
              maxLength={40}
              className="h-11"
            />
          </div>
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
              autoComplete="new-password"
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
            Hesap Oluştur
          </Button>
        </form>
        <p className="mt-5 text-center text-sm text-muted-foreground">
          Zaten hesabın var mı?{" "}
          <Link to="/giris" className="font-semibold text-teal-deep underline">
            Giriş yap
          </Link>
        </p>
        <p className="mt-4 rounded-xl bg-muted px-4 py-3 text-xs text-muted-foreground">
          Not: Hesaplar şimdilik yalnızca bu cihazda saklanır.
        </p>
      </div>
    </div>
  );
}
