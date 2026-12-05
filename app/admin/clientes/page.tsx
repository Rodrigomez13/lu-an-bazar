import { AdminModuleShell,AdminSetupNotice } from "@/components/admin/admin-module-shell";
import { getVehicleLeads } from "@/lib/vehicles";
import { isSupabaseAdminConfigured } from "@/lib/supabase/config";
export const dynamic="force-dynamic";
export default async function LeadsPage(){
 const leads=await getVehicleLeads();
 return <AdminModuleShell activePath="/admin/clientes" eyebrow="Ventas" title="Consultas de clientes" description="Contactos recibidos desde la web y seguimiento comercial de cada oportunidad."><AdminSetupNotice message={!isSupabaseAdminConfigured()?"Falta configurar SUPABASE_SECRET_KEY en Vercel.":undefined}/><div className="overflow-x-auto rounded-xl border bg-card"><table className="w-full text-sm"><thead className="bg-muted text-left"><tr>{["Cliente","Teléfono","Vehículo","Estado","Fecha","Mensaje"].map(x=><th key={x} className="p-3">{x}</th>)}</tr></thead><tbody>{leads.map((l:any)=><tr key={l.id} className="border-t"><td className="p-3 font-semibold">{l.full_name}</td><td className="p-3">{l.phone}</td><td className="p-3">{l.vehicle?.title??"Consulta general"}</td><td className="p-3">{l.status}</td><td className="p-3">{new Date(l.created_at).toLocaleDateString("es-AR")}</td><td className="max-w-xs truncate p-3">{l.message}</td></tr>)}{!leads.length&&<tr><td colSpan={6} className="p-8 text-center text-muted-foreground">Todavía no hay consultas registradas.</td></tr>}</tbody></table></div></AdminModuleShell>;
}
