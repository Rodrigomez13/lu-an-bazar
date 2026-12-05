"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { whatsappUrl } from "@/lib/business";

const links = [
  ["Inicio", "/"],
  ["Vehículos", "/vehiculos"],
  ["Permutas", "/#permutas"],
  ["Financiación", "/#financiacion"],
  ["Cómo comprar", "/#como-comprar"],
  ["Contacto", "/#contacto"],
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 text-foreground shadow-sm backdrop-blur-xl">
      <div className="mx-auto flex min-h-18 max-w-7xl items-center justify-between gap-4 px-5 lg:px-8">
        <Link href="/" className="flex min-w-0 items-center gap-3" aria-label="GF Multimarcas, inicio">
          <Image src="/logo-gf-multimarcas-circular-transparente.png" alt="" width={48} height={48} className="size-11 shrink-0 rounded-full object-contain" priority />
          <span className="min-w-0">
            <strong className="block truncate text-sm font-black tracking-[.16em]">GF MULTIMARCAS</strong>
            <small className="text-[10px] tracking-[.2em] text-muted-foreground">FORMOSA · ARGENTINA</small>
          </span>
        </Link>

        <nav aria-label="Navegación principal" className="hidden items-center gap-5 xl:flex">
          {links.map(([label, href]) => (
            <Link key={label} href={href} className="text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring">
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Button asChild className="hidden bg-primary text-primary-foreground hover:bg-primary/90 sm:inline-flex">
            <a href={whatsappUrl()} target="_blank" rel="noreferrer" aria-label="Contactar a GF Multimarcas por WhatsApp">
              <MessageCircle data-icon="inline-start" /> WhatsApp
            </a>
          </Button>
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger render={<Button variant="outline" size="icon" aria-label="Abrir menú de navegación" className="xl:hidden" />}>
              <Menu />
            </SheetTrigger>
            <SheetContent className="bg-background text-foreground">
              <SheetHeader>
                <SheetTitle>GF MULTIMARCAS</SheetTitle>
              </SheetHeader>
              <nav aria-label="Navegación móvil" className="flex flex-col gap-1 p-5">
                {links.map(([label, href]) => (
                  <Link key={label} href={href} onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-3 font-semibold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
                    {label}
                  </Link>
                ))}
                <a href={whatsappUrl()} target="_blank" rel="noreferrer" onClick={() => setMenuOpen(false)} className="mt-3 flex min-h-12 items-center justify-center gap-2 rounded-lg bg-primary px-3 py-3 text-center font-bold text-primary-foreground">
                  <MessageCircle aria-hidden="true" className="size-4" /> Contactar por WhatsApp
                </a>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
