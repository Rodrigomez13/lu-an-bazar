import Link from "next/link";
import { CarFront, PlusCircle } from "lucide-react";
import { AdminModuleShell,AdminSetupNotice } from "@/components/admin/admin-module-shell";
import { getAdminVehicles,formatMoney } from "@/lib/vehicles";
import { isSupabaseAdminConfigured } from "@/lib/supabase/config";
import { Button } from "@/components/ui/button";
export const dynamic="force-dynamic";
export default async function AdminVehicles(){
 const vehicles=await getAdminVehicles();
 return <AdminModuleShell activePath="/admin/vehiculos" eyebrow="Inventario" title="Vehículos" description="Administrá el stock, precios, imágenes, estado y publicación de cada unidad."><AdminSetupNotice message={!isSupabaseAdminConfigured()?"Falta configurar SUPABASE_SECRET_KEY en Vercel.":undefined}/><div className="mb-5 flex justify-end"><Button disabled><PlusCircle className="mr-2 size-4"/> Nueva unidad (formulario pendiente)</Button></div><div className="overflow-x-auto rounded-xl border bg-card"><table className="w-full text-sm"><thead className="bg-muted text-left"><tr>{["Unidad","Año","Precio","Km","Estado","Web"].map(x=><th key={x} className="p-3">{x}</th>)}</tr></thead><tbody>{vehicles.map(v=><tr key={v.id} className="border-t"><td className="p-3 font-semibold">{v.title}<span className="block text-xs text-muted-foreground">{v.stock_number}</span></td><td className="p-3">{v.year}</td><td className="p-3">{formatMoney(v.price)}</td><td className="p-3">{v.mileage_km.toLocaleString("es-AR")}</td><td className="p-3">{v.status}</td><td className="p-3">{v.published?"Publicado":"Oculto"}</td></tr>)}{!vehicles.length&&<tr><td colSpan={6} className="p-8 text-center text-muted-foreground"><CarFront className="mx-auto mb-2"/>Sin unidades cargadas.</td></tr>}</tbody></table></div><p className="mt-3 text-xs text-muted-foreground">La estructura de inventario ya está creada. La edición y alta desde el panel requieren el formulario CRUD, que se implementará como siguiente bloque.</p></AdminModuleShell>;
}
