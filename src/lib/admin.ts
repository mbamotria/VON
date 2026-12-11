import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
export async function requireAdmin(){const supabase=await createClient();const {data:{user}}=await supabase.auth.getUser();if(!user)redirect("/admin/login");const {data}=await supabase.from("admin_profiles").select("role").eq("user_id",user.id).maybeSingle();if(!data)redirect("/admin/login?reason=not-authorized");return supabase;}
