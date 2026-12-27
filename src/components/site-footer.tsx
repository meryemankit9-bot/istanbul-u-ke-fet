import { Link } from "@tanstack/react-router";

import { Brand, navItems } from "@/components/site-header";

export function SiteFooter() {
  return (
    <footer className="bg-navy-deep text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Brand />
          <p className="mt-4 max-w-sm text-sm text-primary-foreground/70">
            İki kıtayı birleştiren şehri; tarihi, ilçeleri ve lezzetleriyle öğrenirken eğlenerek
            keşfetmen için hazırlandı.
          </p>
        </div>
        <nav aria-label="Alt menü">
          <h2 className="text-sm font-bold uppercase tracking-widest text-secondary">Keşfet</h2>
          <ul className="mt-4 grid gap-2 text-sm">
            {navItems.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="text-primary-foreground/75 hover:text-sun">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Hesap menüsü">
          <h2 className="text-sm font-bold uppercase tracking-widest text-secondary">Hesap</h2>
          <ul className="mt-4 grid gap-2 text-sm">
            <li>
              <Link to="/kayit" className="text-primary-foreground/75 hover:text-sun">
                Üye Ol
              </Link>
            </li>
            <li>
              <Link to="/giris" className="text-primary-foreground/75 hover:text-sun">
                Giriş Yap
              </Link>
            </li>
            <li>
              <Link to="/profil" className="text-primary-foreground/75 hover:text-sun">
                Profilim
              </Link>
            </li>
            <li>
              <Link to="/gorsel-kaynaklari" className="text-primary-foreground/75 hover:text-sun">
                Görsel Kaynakları
              </Link>
            </li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-primary-foreground/10 py-5 text-center text-xs text-primary-foreground/60">
        İstanbul'u Keşfet · Eğitim amaçlı şehir keşif platformu
      </div>
    </footer>
  );
}
