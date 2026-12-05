import "server-only";
import { createAdminSupabaseClient, createPublicSupabaseClient } from "@/lib/supabase/clients";
import { isSupabaseAdminConfigured, isSupabasePublicConfigured } from "@/lib/supabase/config";

export type Vehicle = {
 id:string; stock_number:string; slug:string; title:string; model:string; version:string|null;
 year:number; price:number|null; mileage_km:number; transmission:string; fuel:string;
 body_type:string; color:string|null; description:string; features:string[]; image_urls:string[];
 cover_image_url:string|null; status:string; featured:boolean; published:boolean; accepts_trade:boolean;
 brand?:{name:string}|null;
};
export async function getPublishedVehicles():Promise<Vehicle[]> {
 if(!isSupabasePublicConfigured()) return [];
 try {
  const db=createPublicSupabaseClient();
  const {data,error}=await db.from("vehicles").select("*,brand:vehicle_brands(name)").eq("published",true).in("status",["available","reserved"]).is("archived_at",null).order("featured",{ascending:false}).order("created_at",{ascending:false});
  if(error) throw error;
  return (data??[]) as Vehicle[];
 } catch { return []; }
}
export async function getAdminVehicles():Promise<Vehicle[]> {
 if(!isSupabaseAdminConfigured()) return [];
 const db=createAdminSupabaseClient();
 const {data,error}=await db.from("vehicles").select("*,brand:vehicle_brands(name)").is("archived_at",null).order("created_at",{ascending:false});
 if(error) throw error;
 return (data??[]) as Vehicle[];
}
export async function getVehicleLeads() {
 if(!isSupabaseAdminConfigured()) return [];
 const db=createAdminSupabaseClient();
 const {data,error}=await db.from("vehicle_inquiries").select("*,vehicle:vehicles(title,stock_number)").order("created_at",{ascending:false}).limit(200);
 if(error) throw error;
 return data??[];
}
export const formatMoney=(n:number|null)=>n===null?"Consultar":new Intl.NumberFormat("es-AR",{style:"currency",currency:"ARS",maximumFractionDigits:0}).format(n);
