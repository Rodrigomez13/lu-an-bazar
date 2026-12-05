import Link from "next/link";
import { ArrowUpRight, MapPin, MessageCircle } from "lucide-react";
import { business, mapsUrl, whatsappUrl } from "@/lib/business";

const footerLinks = [
  ["Inicio", "/"],
  ["Vehículos disponibles", "/vehiculos"],
  ["Permutas", "/#permutas"],
  ["Financiación", "/#financiacion"],
  ["Cómo comprar", "/#como-comprar"],
  ["Privacidad", "/privacidad"],
];

export function SiteFooter() {
  return (
    <footer id="pie" className="bg-muted text-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 md:grid-cols-[1.2fr_.8fr_1fr] lg:px-8 lg:py-16">
        <div>
          <Link href="/" className="text-xl font-black tracking-[.14em]">GF MULTIMARCAS</Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-foreground/65">
            Compra, venta y permuta de vehículos en Formosa. Encontrá tu próximo auto con atención personalizada.
          </p>
        </div>
        <nav aria-label="Enlaces del pie de página">
          <p className="font-bold">Explorá</p>
          <ul className="mt-4 flex flex-col gap-3 text-sm text-foreground/65">
            {footerLinks.map(([label, href]) => <li key={label}><Link className="transition-colors hover:text-foreground" href={href}>{label}</Link></li>)}
          </ul>
        </nav>
        <div>
          <p className="font-bold">Hablemos</p>
          <a className="mt-4 flex items-start gap-3 text-sm leading-relaxed text-foreground/65 transition-colors hover:text-foreground" href={mapsUrl} target="_blank" rel="noreferrer">
            <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            <span>{business.address}<ArrowUpRight aria-hidden="true" className="ml-1 inline size-3" /></span>
          </a>
          <a className="mt-4 flex items-center gap-3 text-sm text-foreground/65 transition-colors hover:text-foreground" href={whatsappUrl()} target="_blank" rel="noreferrer">
            <MessageCircle aria-hidden="true" className="size-4 shrink-0" /> {business.phoneDisplay}
          </a>
          <p className="mt-3 text-xs text-foreground/45">Consultas y coordinación de visitas por WhatsApp.</p>
        </div>
      </div>
      <div className="border-t border-foreground/15 px-5 py-4 text-center text-xs text-foreground/45">
        © {new Date().getFullYear()} GF Multimarcas · <Link className="transition-colors hover:text-foreground" href="/ingresar">Acceso administrativo</Link>
      </div>
    </footer>
  );
}
