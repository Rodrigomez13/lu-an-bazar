import Image from "next/image";
import Link from "next/link";
import { CarFront } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { getPublishedVehicles,formatMoney } from "@/lib/vehicles";
export const revalidate=60;
export default async function VehiclesPage(){
 const vehicles=await getPublishedVehicles();
 return <><SiteHeader/><main className="mx-auto min-h-[65vh] max-w-7xl px-5 py-12 lg:px-8"><p className="text-xs font-bold uppercase tracking-[.25em] text-[#e51d2d]">Stock GF</p><h1 className="mt-2 text-4xl font-black">Vehículos disponibles</h1><p className="mt-3 max-w-2xl text-muted-foreground">Explorá las unidades publicadas y consultá por financiación, permutas y disponibilidad.</p>{vehicles.length?<div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">{vehicles.map(v=><Link key={v.id} href={`/vehiculos/${v.slug}`} className="overflow-hidden rounded-2xl border bg-card transition hover:shadow-lg"><div className="relative aspect-[16/10] bg-muted">{v.cover_image_url?<Image src={v.cover_image_url} alt={v.title} fill className="object-cover"/>:<div className="flex h-full items-center justify-center"><CarFront className="size-16 text-muted-foreground/30"/></div>}</div><div className="p-5"><p className="text-xs font-bold uppercase text-[#e51d2d]">{v.brand?.name??"Multimarca"} · {v.year}</p><h2 className="mt-2 text-xl font-extrabold">{v.title}</h2><p className="mt-3 text-2xl font-black">{formatMoney(v.price)}</p><p className="mt-2 text-sm text-muted-foreground">{v.mileage_km.toLocaleString("es-AR")} km · {v.transmission} · {v.fuel}</p></div></Link>)}</div>:<div className="mt-10 rounded-2xl border border-dashed p-12 text-center"><CarFront className="mx-auto size-12 text-muted-foreground"/><p className="mt-4 font-semibold">No hay vehículos publicados en este momento.</p></div>}</main><SiteFooter/></>;
}
