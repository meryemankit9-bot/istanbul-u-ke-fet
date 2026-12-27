import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-sea text-primary-foreground">
      {image ? (
        <img
          src={image}
          alt={imageAlt ?? ""}
          fetchPriority="high"
          className="absolute inset-0 -z-10 h-full w-full object-cover opacity-30"
        />
      ) : null}
      <div className="absolute inset-0 -z-10 wave-pattern opacity-60" />
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <p className="animate-rise inline-flex rounded-full bg-sun px-3 py-1 text-xs font-bold uppercase tracking-widest text-sun-foreground">
          {eyebrow}
        </p>
        <h1 className="animate-rise mt-5 max-w-3xl text-4xl font-extrabold leading-tight sm:text-6xl">
          {title}
        </h1>
        <p className="animate-rise mt-5 max-w-2xl text-base text-primary-foreground/85 sm:text-lg">
          {description}
        </p>
        {children ? <div className="mt-8">{children}</div> : null}
      </div>
    </section>
  );
}
