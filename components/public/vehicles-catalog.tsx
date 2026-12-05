"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowDownUp,
  ArrowRight,
  CalendarDays,
  CarFront,
  Fuel,
  Gauge,
  MessageCircle,
  Search,
  Settings2,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { whatsappUrl } from "@/lib/business";
import type { Vehicle } from "@/lib/vehicles";

const formatVehiclePrice = (price: number | null) =>
  price === null
    ? "Consultar"
    : new Intl.NumberFormat("es-AR", {
        style: "currency",
        currency: "ARS",
        maximumFractionDigits: 0,
      }).format(price);

type SortOrder = "featured" | "price-asc" | "price-desc" | "year-desc";

const sortOptions: { value: SortOrder; label: string }[] = [
  { value: "featured", label: "Destacados" },
  { value: "price-asc", label: "Menor precio" },
  { value: "price-desc", label: "Mayor precio" },
  { value: "year-desc", label: "Más nuevos" },
];

export function VehiclesCatalog({ vehicles }: { vehicles: Vehicle[] }) {
  const [query, setQuery] = useState("");
  const [brand, setBrand] = useState("Todas las marcas");
  const [sort, setSort] = useState<SortOrder>("featured");

  const brands = useMemo(
    () => Array.from(new Set(vehicles.map((vehicle) => vehicle.brand?.name).filter((name): name is string => Boolean(name)))).sort((a, b) => a.localeCompare(b, "es")),
    [vehicles],
  );

  const filteredVehicles = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase("es");
    return vehicles
      .filter((vehicle) => {
        const searchable = `${vehicle.title} ${vehicle.brand?.name ?? ""} ${vehicle.model} ${vehicle.version ?? ""} ${vehicle.year} ${vehicle.stock_number}`.toLocaleLowerCase("es");
        return searchable.includes(normalizedQuery) && (brand === "Todas las marcas" || vehicle.brand?.name === brand);
      })
      .sort((a, b) => {
        if (sort === "price-asc") return (a.price ?? Number.POSITIVE_INFINITY) - (b.price ?? Number.POSITIVE_INFINITY);
        if (sort === "price-desc") return (b.price ?? Number.NEGATIVE_INFINITY) - (a.price ?? Number.NEGATIVE_INFINITY);
        if (sort === "year-desc") return b.year - a.year;
        return Number(b.featured) - Number(a.featured);
      });
  }, [vehicles, query, brand, sort]);

  const hasFilters = query.length > 0 || brand !== "Todas las marcas";
  const clearFilters = () => {
    setQuery("");
    setBrand("Todas las marcas");
  };

  return (
    <section className="mx-auto max-w-7xl px-5 py-9 sm:py-12 lg:px-8">
      <div className="flex flex-col gap-5 border-b border-border pb-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="font-serif text-2xl font-bold sm:text-3xl">Stock disponible</h2>
          <p className="mt-1 text-sm text-muted-foreground">Encontrá el que va con vos.</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <label className="relative min-w-0 sm:w-72">
            <span className="sr-only">Buscar vehículos</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Marca, modelo o año" className="h-11 pl-9" />
          </label>
          <label className="relative">
            <span className="sr-only">Filtrar por marca</span>
            <Settings2 className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <select value={brand} onChange={(event) => setBrand(event.target.value)} className="h-11 w-full appearance-none rounded-md border border-input bg-background pl-9 pr-8 text-sm sm:w-48 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <option>Todas las marcas</option>
              {brands.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label className="relative">
            <span className="sr-only">Ordenar vehículos</span>
            <ArrowDownUp className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <select value={sort} onChange={(event) => setSort(event.target.value as SortOrder)} className="h-11 w-full appearance-none rounded-md border border-input bg-background pl-9 pr-8 text-sm sm:w-48 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              {sortOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
            </select>
          </label>
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 py-5">
        <p className="text-sm text-muted-foreground" aria-live="polite">
          <span className="font-semibold text-foreground">{filteredVehicles.length}</span> {filteredVehicles.length === 1 ? "vehículo" : "vehículos"}
          {hasFilters ? " encontrados" : " en el catálogo"}
        </p>
        {hasFilters && <Button variant="ghost" size="sm" onClick={clearFilters}><X data-icon="inline-start" /> Limpiar filtros</Button>}
      </div>

      {filteredVehicles.length ? (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {filteredVehicles.map((vehicle) => {
            const message = `Hola GF Multimarcas, quiero consultar por ${vehicle.title} (${vehicle.stock_number}). ¿Sigue disponible?`;
            return (
              <article key={vehicle.id} className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl hover:shadow-black/10">
                <Link href={`/vehiculos/${vehicle.slug}`} className="relative block aspect-[16/10] overflow-hidden bg-muted" aria-label={`Ver ${vehicle.title}`}>
                  {vehicle.cover_image_url ? (
                    <Image src={vehicle.cover_image_url} alt={`${vehicle.title} ${vehicle.year}`} fill sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
                  ) : (
                    <div className="flex h-full items-center justify-center"><CarFront className="size-14 text-muted-foreground/40" aria-hidden="true" /></div>
                  )}
                  <span className="absolute left-4 top-4 rounded-md bg-background/90 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-foreground backdrop-blur">{vehicle.featured ? "Destacado" : vehicle.brand?.name ?? "Multimarca"}</span>
                  {vehicle.status === "reserved" && <span className="absolute right-4 top-4 rounded-md bg-secondary px-3 py-1.5 text-xs font-semibold text-secondary-foreground">Reservado</span>}
                </Link>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-semibold uppercase tracking-[.16em] text-primary">{vehicle.brand?.name ?? "GF Multimarcas"} <span className="px-1 text-muted-foreground">/</span> {vehicle.stock_number}</p>
                  <Link href={`/vehiculos/${vehicle.slug}`} className="mt-2 text-xl font-bold leading-snug hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{vehicle.title}</Link>
                  <p className="mt-3 font-serif text-2xl font-bold">{formatVehiclePrice(vehicle.price)}</p>
                  <div className="mt-5 grid grid-cols-3 gap-2 border-y border-border py-4 text-xs text-muted-foreground">
                    <span className="flex flex-col items-center gap-1.5 text-center"><CalendarDays className="size-4 text-primary" aria-hidden="true" />{vehicle.year}</span>
                    <span className="flex flex-col items-center gap-1.5 text-center"><Gauge className="size-4 text-primary" aria-hidden="true" />{vehicle.mileage_km.toLocaleString("es-AR")} km</span>
                    <span className="flex flex-col items-center gap-1.5 text-center"><Fuel className="size-4 text-primary" aria-hidden="true" />{vehicle.fuel}</span>
                  </div>
                  <div className="mt-4 flex items-center justify-between gap-3">
                    <Link href={`/vehiculos/${vehicle.slug}`} className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold transition-colors hover:text-primary">Ver detalles <ArrowRight className="size-4" aria-hidden="true" /></Link>
                    <Button asChild size="sm"><a href={whatsappUrl(message)} target="_blank" rel="noreferrer" aria-label={`Consultar por ${vehicle.title} en WhatsApp`}><MessageCircle data-icon="inline-start" /> Consultar</a></Button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-col items-center rounded-xl border border-dashed border-border px-6 py-16 text-center">
          <CarFront className="size-12 text-muted-foreground/50" aria-hidden="true" />
          <h3 className="mt-4 font-serif text-2xl font-bold">No encontramos ese vehículo</h3>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">Probá con otra búsqueda o marca para ver las unidades disponibles.</p>
          {hasFilters && <Button variant="outline" className="mt-5" onClick={clearFilters}>Limpiar filtros</Button>}
        </div>
      )}
    </section>
  );
}
