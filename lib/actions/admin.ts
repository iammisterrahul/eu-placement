"use server";

import { auth } from "@/lib/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function toggleBlacklistUser(userId: string) {
  const session = await auth();
  if (!session?.user || session.user.role !== "admin") {
    return { error: "Unauthorized" };
  }

  const supabase = await createSupabaseAdminClient();

  const { data: profile } = await supabase
    .from("profiles")
    .select("is_blacklisted")
    .eq("id", userId)
    .single();

  if (!profile) {
    return { error: "User not found" };
  }

  const { error } = await supabase
    .from("profiles")
    .update({ is_blacklisted: !profile.is_blacklisted })
    .eq("id", userId);

  if (error) {
    return { error: "Failed to update blacklist status" };
  }

  revalidatePath("/dashboard/admin/users");
  return { success: true, blacklisted: !profile.is_blacklisted };
}

export async function toggleBlacklistRecruiter(recruiterId: string) {
  const session = await auth();
  if (!session?.user || session.user.role !== "admin") {
    return { error: "Unauthorized" };
  }

  const supabase = await createSupabaseAdminClient();

  const { data: recruiter } = await supabase
    .from("recruiters")
    .select("is_blacklisted, user_id")
    .eq("id", recruiterId)
    .single();

  if (!recruiter) {
    return { error: "Recruiter not found" };
  }

  const newStatus = !recruiter.is_blacklisted;

  // Blacklist both recruiter record and profile
  await supabase
    .from("recruiters")
    .update({ is_blacklisted: newStatus })
    .eq("id", recruiterId);

  await supabase
    .from("profiles")
    .update({ is_blacklisted: newStatus })
    .eq("id", recruiter.user_id);

  revalidatePath("/dashboard/admin/users");
  return { success: true, blacklisted: newStatus };
}

export async function updateUserRole(
  userId: string,
  role: "job_seeker" | "recruiter" | "admin",
) {
  const session = await auth();
  if (!session?.user || session.user.role !== "admin") {
    return { error: "Unauthorized" };
  }

  if (userId === session.user.id) {
    return { error: "Cannot change your own role" };
  }

  const supabase = await createSupabaseAdminClient();

  const { error } = await supabase
    .from("profiles")
    .update({ role })
    .eq("id", userId);

  if (error) {
    return { error: "Failed to update role" };
  }

  // Create role-specific row if needed
  if (role === "recruiter") {
    const { data: existing } = await supabase
      .from("recruiters")
      .select("id")
      .eq("user_id", userId)
      .single();
    if (!existing) {
      await supabase.from("recruiters").insert({ user_id: userId });
    }
  } else if (role === "job_seeker") {
    const { data: existing } = await supabase
      .from("job_seekers")
      .select("id")
      .eq("user_id", userId)
      .single();
    if (!existing) {
      await supabase.from("job_seekers").insert({ user_id: userId });
    }
  }

  revalidatePath("/dashboard/admin/users");
  return { success: true };
}
