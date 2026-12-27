import { Link, useNavigate } from "@tanstack/react-router";
import { Compass, LogOut, Menu, Trophy, UserRound } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useAuth } from "@/hooks/use-auth";
import { signOut } from "@/lib/local-store";

export const navItems = [
  { to: "/", label: "Ana Sayfa" },
  { to: "/tarihi-istanbul", label: "Tarihi İstanbul" },
  { to: "/ilceler", label: "İlçeler" },
  { to: "/lezzetler", label: "Lezzetler" },
  { to: "/yarisma", label: "Bilgi Yarışması" },
  { to: "/liderlik", label: "Liderlik Tablosu" },
] as const;

export function Brand() {
  return (
    <Link to="/" className="flex items-center gap-2.5 text-primary-foreground">
      <span className="grid size-9 place-items-center rounded-xl bg-sun text-sun-foreground shadow-glow">
        <Compass className="size-5" aria-hidden />
      </span>
      <span className="font-display text-lg font-extrabold tracking-tight">
        İstanbul'u <span className="text-secondary">Keşfet</span>
      </span>
    </Link>
  );
}

export function SiteHeader() {
  const { user, ready } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleSignOut = () => {
    signOut();
    setOpen(false);
    toast.success("Çıkış yapıldı. Yine bekleriz!");
    void navigate({ to: "/" });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-primary-foreground/10 bg-navy-deep/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Brand />

        <nav aria-label="Ana menü" className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              className="rounded-full px-3 py-2 text-sm font-medium text-primary-foreground/75 transition-colors hover:bg-primary-foreground/10 hover:text-primary-foreground"
              activeProps={{ className: "bg-primary-foreground/10 text-secondary" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {ready && user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="hidden gap-2 rounded-full bg-primary-foreground/10 pl-1.5 text-primary-foreground hover:bg-primary-foreground/20 hover:text-primary-foreground lg:inline-flex"
                >
                  <span className="grid size-7 place-items-center rounded-full bg-secondary text-xs font-bold text-secondary-foreground">
                    {user.name.charAt(0).toLocaleUpperCase("tr")}
                  </span>
                  <span className="max-w-28 truncate">{user.name}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-52">
                <DropdownMenuLabel className="truncate">{user.email}</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link to="/profil">
                    <UserRound /> Profilim
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/liderlik">
                    <Trophy /> Liderlik Tablosu
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onSelect={handleSignOut}>
                  <LogOut /> Çıkış Yap
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="hidden items-center gap-2 lg:flex">
              <Button
                asChild
                variant="ghost"
                className="rounded-full text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
              >
                <Link to="/giris">Giriş Yap</Link>
              </Button>
              <Button
                asChild
                className="rounded-full bg-sun font-semibold text-sun-foreground hover:bg-sun/90"
              >
                <Link to="/kayit">Üye Ol</Link>
              </Button>
            </div>
          )}

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon-lg"
                aria-label="Menüyü aç"
                className="text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground lg:hidden"
              >
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[85vw] max-w-sm bg-navy-deep text-primary-foreground"
            >
              <SheetHeader>
                <SheetTitle className="text-left font-display text-primary-foreground">
                  Menü
                </SheetTitle>
              </SheetHeader>
              <nav aria-label="Mobil menü" className="flex flex-col gap-1 px-4">
                {navItems.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setOpen(false)}
                    activeOptions={{ exact: item.to === "/" }}
                    className="rounded-xl px-4 py-3 text-base font-medium text-primary-foreground/80 hover:bg-primary-foreground/10"
                    activeProps={{ className: "bg-primary-foreground/10 text-secondary" }}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-4 flex flex-col gap-2 border-t border-primary-foreground/10 px-4 pt-4">
                {ready && user ? (
                  <>
                    <Button
                      asChild
                      className="h-11 rounded-full bg-secondary text-secondary-foreground hover:bg-secondary/90"
                    >
                      <Link to="/profil" onClick={() => setOpen(false)}>
                        <UserRound /> Profilim ({user.name})
                      </Link>
                    </Button>
                    <Button
                      variant="ghost"
                      onClick={handleSignOut}
                      className="h-11 rounded-full text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
                    >
                      <LogOut /> Çıkış Yap
                    </Button>
                  </>
                ) : (
                  <>
                    <Button
                      asChild
                      className="h-11 rounded-full bg-sun font-semibold text-sun-foreground hover:bg-sun/90"
                    >
                      <Link to="/kayit" onClick={() => setOpen(false)}>
                        Üye Ol
                      </Link>
                    </Button>
                    <Button
                      asChild
                      variant="ghost"
                      className="h-11 rounded-full text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
                    >
                      <Link to="/giris" onClick={() => setOpen(false)}>
                        Giriş Yap
                      </Link>
                    </Button>
                  </>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
