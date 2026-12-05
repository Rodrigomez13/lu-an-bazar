import type {Metadata,Viewport} from "next";
import {Montserrat} from "next/font/google";
import {ThemeProvider} from "@/components/theme-provider";
import {Toaster} from "@/components/ui/sonner";
import {business} from "@/lib/business";
import "./globals.css";
const montserrat=Montserrat({subsets:["latin"],variable:"--font-montserrat",display:"swap"});
export const metadata:Metadata={metadataBase:new URL(business.siteUrl),title:{default:"GF Multimarcas | Compra, venta y permuta de vehículos en Formosa",template:"%s | GF Multimarcas"},description:"Autos, camionetas y vehículos multimarca en Formosa. Consultá disponibilidad y permutas por WhatsApp.",applicationName:business.name,icons:{icon:"/images/brand/gf-logo.svg"},openGraph:{type:"website",locale:"es_AR",siteName:business.name,title:"GF Multimarcas",description:"Encontrá tu próximo vehículo."}};
export const viewport:Viewport={themeColor:"#090b0f",width:"device-width",initialScale:1};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="es" className={`${montserrat.variable} bg-background`} suppressHydrationWarning><body className="antialiased"><ThemeProvider>{children}<Toaster richColors/></ThemeProvider></body></html>}
