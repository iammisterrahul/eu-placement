"use server";

import { auth } from "@/lib/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function getAdminUserDetails(userId: string) {
  const session = await auth();
  if (!session?.user || session.user.role !== "admin") {
    return { error: "Unauthorized" };
  }

  const supabase = await createSupabaseAdminClient();

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .single();

  if (!profile) return { error: "User not found" };

  let roleData = null;
  if (profile.role === "job_seeker") {
    const { data } = await supabase
      .from("job_seekers")
      .select("*")
      .eq("user_id", userId)
      .single();
    roleData = data;
  } else if (profile.role === "recruiter") {
    const { data } = await supabase
      .from("recruiters")
      .select("*")
      .eq("user_id", userId)
      .single();
    roleData = data;
  }

  return { profile, roleData };
}

export async function adminUpdateProfile(userId: string, formData: FormData) {
  const session = await auth();
  if (!session?.user || session.user.role !== "admin") {
    return { error: "Unauthorized" };
  }

  const supabase = await createSupabaseAdminClient();

  const fullName = formData.get("full_name") as string;
  const email = formData.get("email") as string;

  if (!fullName || fullName.length < 2) {
    return { error: "Name must be at least 2 characters" };
  }
  if (!email || !email.includes("@")) {
    return { error: "Valid email required" };
  }

  const { error } = await supabase
    .from("profiles")
    .update({ full_name: fullName, email })
    .eq("id", userId);

  if (error) return { error: "Failed to update profile" };

  revalidatePath("/dashboard/admin/users");
  return { success: true };
}

export async function adminUpdateJobSeeker(userId: string, formData: FormData) {
  const session = await auth();
  if (!session?.user || session.user.role !== "admin") {
    return { error: "Unauthorized" };
  }

  const supabase = await createSupabaseAdminClient();

  const data = {
    phone: (formData.get("phone") as string) || null,
    designation: (formData.get("designation") as string) || null,
    skills:
      (formData.get("skills") as string)
        ?.split(",")
        .map((s) => s.trim())
        .filter(Boolean) || [],
    experience: Number(formData.get("experience")) || 0,
    portfolio_url: (formData.get("portfolio_url") as string) || null,
    linkedin_url: (formData.get("linkedin_url") as string) || null,
  };

  const { error } = await supabase
    .from("job_seekers")
    .update(data)
    .eq("user_id", userId);

  if (error) return { error: "Failed to update job seeker data" };

  revalidatePath("/dashboard/admin/users");
  return { success: true };
}

export async function adminUpdateRecruiter(userId: string, formData: FormData) {
  const session = await auth();
  if (!session?.user || session.user.role !== "admin") {
    return { error: "Unauthorized" };
  }

  const supabase = await createSupabaseAdminClient();

  const data = {
    company_name: (formData.get("company_name") as string) || null,
    company_website: (formData.get("company_website") as string) || null,
    company_description:
      (formData.get("company_description") as string) || null,
  };

  const { error } = await supabase
    .from("recruiters")
    .update(data)
    .eq("user_id", userId);

  if (error) return { error: "Failed to update recruiter data" };

  revalidatePath("/dashboard/admin/users");
  return { success: true };
}
