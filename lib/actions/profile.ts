"use server";

import { auth } from "@/lib/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/server";
import {
  jobSeekerProfileSchema,
  recruiterProfileSchema,
} from "@/lib/validations/schemas";
import { revalidatePath } from "next/cache";

export async function updateJobSeekerProfile(formData: FormData) {
  const session = await auth();
  if (!session?.user || session.user.role !== "job_seeker") {
    return { error: "Unauthorized" };
  }

  const raw = {
    phone: formData.get("phone") as string,
    skills:
      (formData.get("skills") as string)
        ?.split(",")
        .map((s) => s.trim())
        .filter(Boolean) || [],
    experience: Number(formData.get("experience")) || 0,
    designation: (formData.get("designation") as string) || undefined,
    portfolio_url: (formData.get("portfolio_url") as string) || "",
    linkedin_url: (formData.get("linkedin_url") as string) || "",
  };

  const parsed = jobSeekerProfileSchema.safeParse(raw);
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }

  const supabase = await createSupabaseAdminClient();

  const { error } = await supabase.from("job_seekers").upsert(
    {
      user_id: session.user.id,
      ...parsed.data,
    },
    { onConflict: "user_id" },
  );

  if (error) {
    return { error: "Failed to update profile" };
  }

  revalidatePath("/dashboard");
  return { success: true };
}

export async function updateRecruiterProfile(formData: FormData) {
  const session = await auth();
  if (!session?.user || session.user.role !== "recruiter") {
    return { error: "Unauthorized" };
  }

  const raw = {
    company_name: formData.get("company_name") as string,
    company_website: (formData.get("company_website") as string) || "",
    company_description:
      (formData.get("company_description") as string) || undefined,
  };

  const parsed = recruiterProfileSchema.safeParse(raw);
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }

  const supabase = await createSupabaseAdminClient();

  const { error } = await supabase.from("recruiters").upsert(
    {
      user_id: session.user.id,
      ...parsed.data,
    },
    { onConflict: "user_id" },
  );

  if (error) {
    return { error: "Failed to update profile" };
  }

  revalidatePath("/dashboard");
  return { success: true };
}

export async function getProfile() {
  const session = await auth();
  if (!session?.user) return null;

  const supabase = await createSupabaseAdminClient();

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", session.user.id)
    .single();

  if (!profile) return null;

  if (profile.role === "job_seeker") {
    let { data: seeker } = await supabase
      .from("job_seekers")
      .select("*")
      .eq("user_id", session.user.id)
      .single();

    // Auto-create job_seeker row if missing
    if (!seeker) {
      const { data: created } = await supabase
        .from("job_seekers")
        .insert({ user_id: session.user.id })
        .select("*")
        .single();
      seeker = created;
    }

    return { ...profile, job_seeker: seeker };
  }

  if (profile.role === "recruiter") {
    let { data: recruiter } = await supabase
      .from("recruiters")
      .select("*")
      .eq("user_id", session.user.id)
      .single();

    // Auto-create recruiter row if missing (e.g. signed up before fix)
    if (!recruiter) {
      const { data: created } = await supabase
        .from("recruiters")
        .insert({ user_id: session.user.id })
        .select("*")
        .single();
      recruiter = created;
    }

    return { ...profile, recruiter };
  }

  return profile;
}
