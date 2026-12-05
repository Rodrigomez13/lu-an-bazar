import Image from "next/image";
import { notFound } from "next/navigation";
import { MessageCircle, CheckCircle2 } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { getPublishedVehicles,formatMoney } from "@/lib/vehicles";
import { whatsappUrl } from "@/lib/business";
import { Button } from "@/components/ui/button";
export default async function VehicleDetail({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params; const vehicle=(await getPublishedVehicles()).find(v=>v.slug===slug); if(!vehicle) notFound();
 const message=`Hola GF Multimarcas, quiero consultar por ${vehicle.title} (${vehicle.stock_number}). ¿Sigue disponible? También quisiera saber por permutas.`;
 return <><SiteHeader/><main className="mx-auto max-w-7xl px-5 py-10 lg:px-8"><a href="/vehiculos" className="text-sm font-semibold text-[#e51d2d]">← Volver al stock</a><div className="mt-6 grid gap-10 lg:grid-cols-[1.15fr_.85fr]"><div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted">{vehicle.cover_image_url?<Image src={vehicle.cover_image_url} alt={vehicle.title} fill priority className="object-cover"/>:<div className="flex h-full items-center justify-center text-muted-foreground">Imagen próximamente</div>}</div><div><p className="text-xs font-bold uppercase tracking-[.25em] text-[#e51d2d]">{vehicle.brand?.name??"GF Multimarcas"} · {vehicle.stock_number}</p><h1 className="mt-3 text-4xl font-black">{vehicle.title}</h1><p className="mt-5 text-3xl font-black">{formatMoney(vehicle.price)}</p><div className="mt-6 grid grid-cols-2 gap-3">{[["Año",vehicle.year],["Kilometraje",vehicle.mileage_km.toLocaleString("es-AR")+" km"],["Caja",vehicle.transmission],["Combustible",vehicle.fuel],["Carrocería",vehicle.body_type],["Color",vehicle.color??"A confirmar"]].map(([k,v])=><div key={k as string} className="rounded-xl bg-muted p-4"><p className="text-xs text-muted-foreground">{k}</p><p className="mt-1 font-bold">{v}</p></div>)}</div><p className="mt-6 leading-relaxed text-muted-foreground">{vehicle.description}</p><div className="mt-5 flex items-center gap-2 text-sm"><CheckCircle2 className="size-4 text-green-600"/> {vehicle.accepts_trade?"Se evalúan permutas":"Consultar opciones de permuta"}</div><Button asChild size="lg" className="mt-7 w-full bg-[#e51d2d] text-white hover:bg-[#c91525]"><a href={whatsappUrl(message)} target="_blank" rel="noreferrer"><MessageCircle className="mr-2 size-4"/> Consultar por WhatsApp</a></Button></div></div></main><SiteFooter/></>;
}
