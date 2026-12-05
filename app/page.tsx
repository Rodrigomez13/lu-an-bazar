import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, BadgeCheck, CarFront, Check, MessageCircle, ShieldCheck, WalletCards } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Button } from "@/components/ui/button";
import { business, whatsappUrl } from "@/lib/business";
import { formatMoney, getPublishedVehicles } from "@/lib/vehicles";

export const revalidate = 60;

export default async function Home() {
  const vehicles = await getPublishedVehicles();
  const featured = vehicles.filter((vehicle) => vehicle.featured).slice(0, 3);
  const cards = (featured.length ? featured : vehicles).slice(0, 3);

  return (
    <>
      <SiteHeader />
      <main>
        <section className="relative isolate flex min-h-[620px] items-end overflow-hidden bg-background text-foreground sm:min-h-[680px]">
          <Image
            src="/images/gf-showroom-editorial.png"
            alt="Autos seleccionados frente a un concesionario multimarca"
            fill
            priority
            sizes="100vw"
            className="-z-20 object-cover object-center"
          />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-background via-background/85 to-background/20" />
          <div className="mx-auto flex w-full max-w-7xl flex-col items-start px-5 pb-16 pt-28 sm:pb-20 lg:px-8">
            <p className="text-xs font-bold uppercase tracking-[.3em] text-primary-foreground">GF MULTIMARCAS <span className="mx-2 text-foreground/50">/</span> FORMOSA</p>
            <h1 className="mt-6 max-w-3xl text-balance text-5xl font-black leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">
              Un buen camino empieza con una buena elección.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-foreground/75 sm:text-lg">
              Autos y camionetas seleccionados, con asesoramiento cercano para comprar, vender o dar tu vehículo en parte de pago.
            </p>
            <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                <Link href="/vehiculos">Explorar vehículos <ArrowRight data-icon="inline-end" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-foreground/45 bg-background/30 text-foreground hover:bg-background/60 hover:text-foreground">
                <a href={whatsappUrl("Hola GF Multimarcas, quiero recibir asesoramiento.")} target="_blank" rel="noreferrer">
                  <MessageCircle data-icon="inline-start" /> Hablar con un asesor
                </a>
              </Button>
            </div>
            <a href="#stock" className="mt-12 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[.2em] text-foreground/65 transition-colors hover:text-foreground">
              Conocé GF Multimarcas <ArrowDown aria-hidden="true" className="size-4" />
            </a>
          </div>
        </section>

        <section id="stock" className="scroll-mt-24 mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.24em] text-primary">Stock actualizado</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Vehículos destacados</h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">Unidades publicadas por nuestro equipo. Consultá disponibilidad y coordiná una visita.</p>
            </div>
            <Button asChild variant="outline"><Link href="/vehiculos">Ver todo el stock <ArrowRight data-icon="inline-end" /></Link></Button>
          </div>
          {cards.length ? (
            <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {cards.map((vehicle) => (
                <Link key={vehicle.id} href={`/vehiculos/${vehicle.slug}`} className="group overflow-hidden rounded-xl border bg-card transition-shadow hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring">
                  <div className="relative aspect-[16/10] bg-muted">
                    {vehicle.cover_image_url ? <Image src={vehicle.cover_image_url} alt={vehicle.title} fill sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" /> : <div className="flex h-full items-center justify-center"><CarFront aria-hidden="true" className="size-16 text-muted-foreground/50" /></div>}
                    <span className="absolute left-4 top-4 rounded-full bg-background px-3 py-1 text-xs font-bold text-foreground">{vehicle.status === "reserved" ? "Reservado" : "Disponible"}</span>
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-primary">{vehicle.brand?.name ?? "Multimarca"} · {vehicle.year}</p>
                    <h3 className="mt-2 text-xl font-extrabold">{vehicle.title}</h3>
                    <p className="mt-3 text-2xl font-black">{formatMoney(vehicle.price)}</p>
                    <p className="mt-3 text-sm text-muted-foreground">{vehicle.mileage_km.toLocaleString("es-AR")} km <span aria-hidden="true">·</span> {vehicle.transmission} <span aria-hidden="true">·</span> {vehicle.fuel}</p>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="mt-8 flex flex-col items-start gap-5 rounded-xl border bg-card p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div className="flex items-start gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-muted"><CarFront aria-hidden="true" className="size-6 text-muted-foreground" /></span>
                <div><h3 className="font-bold">Estamos actualizando el stock</h3><p className="mt-1 max-w-lg text-sm leading-relaxed text-muted-foreground">Consultanos por las unidades disponibles; te ayudamos a encontrar una opción que se ajuste a lo que buscás.</p></div>
              </div>
              <Button asChild><a href={whatsappUrl("Hola, quisiera consultar por los vehículos disponibles.")} target="_blank" rel="noreferrer">Consultar stock <MessageCircle data-icon="inline-end" /></a></Button>
            </div>
          )}
        </section>

        <section id="permutas" className="scroll-mt-24 border-y bg-muted/50">
          <div className="mx-auto grid max-w-7xl gap-8 px-5 py-16 md:grid-cols-[1fr_auto] md:items-center lg:px-8 lg:py-20">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[.24em] text-primary">Tu usado también puede acercarte</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">¿Pensás en cambiar de vehículo?</h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">Contanos qué vehículo tenés y cuál te interesa. Revisamos la información y te orientamos sobre la posibilidad de tomarlo como parte de pago.</p>
            </div>
            <Button asChild size="lg"><a href={whatsappUrl("Hola, quiero consultar por una permuta. Mi vehículo es:")} target="_blank" rel="noreferrer">Consultar por una permuta <ArrowRight data-icon="inline-end" /></a></Button>
          </div>
        </section>

        <section id="financiacion" className="scroll-mt-24 mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
          <div className="grid gap-8 rounded-xl border bg-muted p-7 text-foreground sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="max-w-2xl">
              <div className="flex size-11 items-center justify-center rounded-full bg-foreground/10"><WalletCards aria-hidden="true" className="size-5" /></div>
              <p className="mt-5 text-xs font-bold uppercase tracking-[.24em] text-foreground/60">Opciones para tu compra</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Consultá alternativas de financiación</h2>
              <p className="mt-4 text-sm leading-relaxed text-foreground/70">Las opciones pueden variar según el vehículo y la operación. Escribinos para conocer las condiciones vigentes antes de tomar una decisión.</p>
            </div>
            <Button asChild size="lg" variant="secondary"><a href={whatsappUrl("Hola, quisiera consultar las opciones de financiación disponibles.")} target="_blank" rel="noreferrer">Consultar condiciones <MessageCircle data-icon="inline-end" /></a></Button>
          </div>
        </section>

        <section id="como-comprar" className="scroll-mt-24 border-y">
          <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[.24em] text-primary">Acompañamiento cercano</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Comprar, sin vueltas</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">Te acompañamos desde la primera consulta hasta que encuentres la unidad indicada.</p>
            </div>
            <div className="mt-9 grid gap-4 md:grid-cols-3">
              {[
                { icon: CarFront, title: "Elegí tu vehículo", description: "Explorá el stock publicado o contanos qué estás buscando." },
                { icon: MessageCircle, title: "Hablemos", description: "Respondemos tus consultas y coordinamos los próximos pasos." },
                { icon: BadgeCheck, title: "Revisá los detalles", description: "Confirmá disponibilidad, documentación y condiciones de la operación con nuestro equipo." },
              ].map(({ icon: Icon, title, description }) => (
                <article key={title} className="rounded-xl border bg-card p-6">
                  <Icon aria-hidden="true" className="size-6 text-primary" />
                  <h3 className="mt-5 font-bold">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-5 px-5 py-12 sm:grid-cols-2 lg:grid-cols-3 lg:px-8 lg:py-16" aria-label="Nuestro compromiso">
          {[
            { icon: ShieldCheck, title: "Información clara", description: "Consultá los detalles disponibles de cada unidad." },
            { icon: BadgeCheck, title: "Atención personal", description: "Asesoramiento directo para resolver tus dudas." },
            { icon: Check, title: "Operación acompañada", description: "Coordiná cada paso con nuestro equipo en Formosa." },
          ].map(({ icon: Icon, title, description }) => (
            <div key={title} className="flex items-start gap-4 rounded-xl border p-5">
              <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
              <div><h3 className="font-bold">{title}</h3><p className="mt-1 text-sm leading-relaxed text-muted-foreground">{description}</p></div>
            </div>
          ))}
        </section>

        <section id="contacto" className="scroll-mt-24 bg-primary text-primary-foreground">
          <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-12 sm:flex-row sm:items-center sm:justify-between lg:px-8 lg:py-14">
            <div><p className="text-xs font-bold uppercase tracking-[.24em] text-primary-foreground/75">Estamos en {business.address.split(",")[0]}</p><h2 className="mt-2 text-2xl font-black sm:text-3xl">¿Tenés una consulta?</h2><p className="mt-2 text-sm text-primary-foreground/85">Hablemos y encontramos juntos el próximo paso.</p></div>
            <Button asChild size="lg" variant="secondary"><a href={whatsappUrl("Hola GF Multimarcas, quisiera hacer una consulta.")} target="_blank" rel="noreferrer"><MessageCircle data-icon="inline-start" /> Escribir por WhatsApp</a></Button>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
