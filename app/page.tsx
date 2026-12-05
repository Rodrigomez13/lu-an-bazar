import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, CarFront, MessageCircle, ShieldCheck, SlidersHorizontal } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Button } from "@/components/ui/button";
import { business, whatsappUrl } from "@/lib/business";
import { formatMoney, getPublishedVehicles } from "@/lib/vehicles";

export const revalidate=60;
export default async function Home(){
 const vehicles=await getPublishedVehicles();
 const featured=vehicles.filter(v=>v.featured).slice(0,3);
 const cards=(featured.length?featured:vehicles).slice(0,3);
 return <>
  <SiteHeader/>
  <main>
   <section className="relative overflow-hidden bg-[#090b0f] text-white">
    <div className="absolute inset-0 opacity-25" style={{backgroundImage:"radial-gradient(circle at 78% 18%,#e31b2b 0,transparent 28%),linear-gradient(120deg,transparent 35%,#262a30 100%)"}}/>
    <div className="relative mx-auto grid min-h-[590px] max-w-7xl items-center gap-10 px-5 py-16 lg:grid-cols-[1.1fr_.9fr] lg:px-8">
     <div>
      <p className="text-xs font-bold uppercase tracking-[.35em] text-[#ef2636]">GF MULTIMARCAS · FORMOSA</p>
      <h1 className="mt-5 max-w-3xl text-balance text-5xl font-black leading-[1.02] tracking-tight sm:text-7xl">Encontrá tu próximo <span className="text-[#ed1c2e]">vehículo.</span></h1>
      <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/65">Autos, camionetas y oportunidades seleccionadas. Te acompañamos para encontrar el vehículo que estás buscando.</p>
      <div className="mt-8 flex flex-wrap gap-3">
       <Button asChild size="lg" className="bg-[#e51d2d] text-white hover:bg-[#c91525]"><Link href="/vehiculos">Ver vehículos <ArrowRight className="ml-2 size-4"/></Link></Button>
       <Button asChild size="lg" variant="outline" className="border-white/25 bg-white/5 text-white hover:bg-white/10"><a href={whatsappUrl("Hola GF Multimarcas, quiero consultar por los vehículos disponibles.")} target="_blank" rel="noreferrer"><MessageCircle className="mr-2 size-4"/> Hablar por WhatsApp</a></Button>
      </div>
      <div className="mt-12 grid max-w-xl grid-cols-3 gap-4 border-t border-white/15 pt-6 text-sm">
       <div><strong className="block text-2xl font-black">100%</strong><span className="text-white/50">Atención personal</span></div>
       <div><strong className="block text-2xl font-black">GF</strong><span className="text-white/50">Multimarcas</span></div>
       <div><strong className="block text-2xl font-black">Formosa</strong><span className="text-white/50">Estamos cerca</span></div>
      </div>
     </div>
     <div className="relative mx-auto w-full max-w-xl">
      <div className="absolute inset-6 rounded-full bg-[#e51d2d]/20 blur-3xl"/>
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#252a31] to-[#090b0f] p-7 shadow-2xl">
       <div className="flex items-center justify-between"><span className="text-xs font-bold tracking-[.25em] text-white/60">GF MULTIMARCAS</span><span className="rounded-full bg-[#e51d2d] px-3 py-1 text-[10px] font-bold">SELECCIÓN GF</span></div>
       <div className="my-8 flex aspect-[4/3] items-center justify-center rounded-2xl border border-white/10 bg-black/30">
        <div className="text-center"><CarFront className="mx-auto size-32 text-white/75" strokeWidth={1}/><p className="mt-3 text-xs tracking-[.3em] text-white/45">TU PRÓXIMO AUTO</p></div>
       </div>
       <p className="text-2xl font-black">Tu próximo camino empieza acá.</p><p className="mt-2 text-sm text-white/55">Consultá disponibilidad y opciones de permuta.</p>
      </div>
     </div>
    </div>
   </section>
   <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
    <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[.25em] text-[#e51d2d]">Oportunidades disponibles</p><h2 className="mt-2 text-4xl font-black tracking-tight">Vehículos destacados</h2></div><Button asChild variant="outline"><Link href="/vehiculos">Ver todo el stock <ArrowRight className="ml-2 size-4"/></Link></Button></div>
    {cards.length? <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">{cards.map(v=><Link key={v.id} href={`/vehiculos/${v.slug}`} className="group overflow-hidden rounded-2xl border bg-card transition hover:-translate-y-1 hover:shadow-xl"><div className="relative aspect-[16/10] bg-muted">{v.cover_image_url?<Image src={v.cover_image_url} alt={v.title} fill className="object-cover transition duration-500 group-hover:scale-105"/>:<div className="flex h-full items-center justify-center"><CarFront className="size-20 text-muted-foreground/30"/></div>}<span className="absolute left-4 top-4 rounded-full bg-[#e51d2d] px-3 py-1 text-xs font-bold text-white">{v.status==="reserved"?"Reservado":"Disponible"}</span></div><div className="p-5"><p className="text-xs font-bold uppercase tracking-wider text-[#e51d2d]">{v.brand?.name??"Multimarca"} · {v.year}</p><h3 className="mt-2 text-xl font-extrabold">{v.title}</h3><p className="mt-3 text-2xl font-black">{formatMoney(v.price)}</p><p className="mt-3 text-sm text-muted-foreground">{v.mileage_km.toLocaleString("es-AR")} km · {v.transmission} · {v.fuel}</p></div></Link>)}</div>:<div className="mt-8 rounded-2xl border border-dashed p-12 text-center"><CarFront className="mx-auto size-12 text-muted-foreground"/><h3 className="mt-4 text-xl font-bold">Estamos preparando el catálogo</h3><p className="mt-2 text-muted-foreground">Consultanos por WhatsApp para conocer las unidades disponibles.</p></div>}
   </section>
   <section className="bg-[#101318] py-16 text-white"><div className="mx-auto grid max-w-7xl gap-8 px-5 md:grid-cols-3 lg:px-8">{[[ShieldCheck,"Atención transparente","Información clara de cada unidad."],[BadgeCheck,"Acompañamiento","Te ayudamos durante todo el proceso."],[SlidersHorizontal,"Permutas","Evaluamos tu usado como parte de pago."]].map(([I,t,d])=>{const Icon=I as typeof ShieldCheck;return <div key={t as string} className="rounded-2xl border border-white/10 p-6"><Icon className="size-8 text-[#ed1c2e]"/><h3 className="mt-4 text-xl font-bold">{t as string}</h3><p className="mt-2 text-sm text-white/55">{d as string}</p></div>})}</div></section>
  </main><SiteFooter/>
 </>;
}
