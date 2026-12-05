export const business = {
  name: "GF Multimarcas",
  address: "Formosa Capital, Formosa, Argentina",
  phoneDisplay: "+54 9 370 465-4397",
  whatsappNumber: "5493704654397",
  instagramHandle: "@gfmultimarcas",
  instagramUrl: process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "",
  facebookUrl: process.env.NEXT_PUBLIC_FACEBOOK_URL ?? "",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.gfmultimarcas.com.ar",
} as const;
export function whatsappUrl(message?: string) {
  const base = `https://wa.me/${business.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(business.address)}`;
