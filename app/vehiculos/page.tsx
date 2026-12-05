import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { VehiclesCatalog } from "@/components/public/vehicles-catalog";
import { getPublishedVehicles } from "@/lib/vehicles";

export const revalidate = 60;

export default async function VehiclesPage() {
  const vehicles = await getPublishedVehicles();

  return (
    <>
      <SiteHeader />
      <main>
        <section className="relative overflow-hidden bg-secondary px-5 py-12 sm:py-16 lg:py-20">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-10 lg:flex-row lg:items-end lg:px-8">
            <div className="max-w-3xl">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.24em] text-primary">
                <span className="size-2 rounded-full bg-primary" /> GF Multimarcas · Formosa
              </p>
              <h1 className="mt-5 text-balance text-4xl font-black tracking-tight sm:text-6xl">
                Encontrá tu próximo <span className="text-primary">vehículo.</span>
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                Unidades seleccionadas, información clara y atención personalizada. Explorá el stock y consultanos por financiación o permuta.
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-4 border-t border-border pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <span className="font-serif text-5xl font-bold">{vehicles.length}</span>
              <span className="max-w-28 text-sm leading-relaxed text-muted-foreground">unidades en stock para descubrir</span>
            </div>
          </div>
        </section>
        <VehiclesCatalog vehicles={vehicles} />
      </main>
      <SiteFooter />
    </>
  );
}
