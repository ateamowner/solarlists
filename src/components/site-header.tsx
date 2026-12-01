import Link from "next/link";
import { HeaderConsultCta } from "@/components/header-consult-cta";
import { primaryNav } from "@/config/site";
import { LogoIcon, Wordmark } from "@/theme/logo-mark";

export function SiteHeader() {
  const links = primaryNav.filter((item) => item.href !== "/consult/");

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-3 gap-y-2 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <LogoIcon />
          <span className="whitespace-nowrap text-[19px] sm:text-[22px]">
            <Wordmark />
          </span>
        </Link>
        <nav
          aria-label="Primary"
          className="flex flex-wrap items-center justify-end gap-x-3 gap-y-2 font-mono text-[11px] uppercase tracking-[0.14em] sm:gap-x-5"
        >
          {links.map((item) => (
            <Link key={item.href} href={item.href} className="hover:underline">
              {item.label}
            </Link>
          ))}
          <HeaderConsultCta />
        </nav>
      </div>
    </header>
  );
}
