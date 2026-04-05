"use server";

import { auth } from "@/lib/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/server";
import type {
    RequirementSubmission,
    ResumeSubmission,
} from "@/lib/types/database";

async function requireAdmin() {
  const session = await auth();
  if (!session?.user || session.user.role !== "admin") {
    return null;
  }
  return session;
}

// ============================================
// REQUIREMENT SUBMISSIONS (Job Postings)
// ============================================

export async function getAllRequirementSubmissions(status?: string) {
  const session = await requireAdmin();
  if (!session) return { error: "Unauthorized" };

  const supabase = await createSupabaseAdminClient();

  let query = supabase
    .from("requirement_submissions")
    .select("*")
    .order("created_at", { ascending: false });

  if (status) {
    query = query.eq("status", status);
  }

  const { data, error } = await query;

  if (error) return { error: "Failed to fetch requirement submissions" };
  return { submissions: data as RequirementSubmission[] };
}

export async function updateRequirementStatus(
  id: string,
  status: "approved" | "rejected",
) {
  const session = await requireAdmin();
  if (!session) return { error: "Unauthorized" };

  const supabase = await createSupabaseAdminClient();

  const { error } = await supabase
    .from("requirement_submissions")
    .update({ status })
    .eq("id", id);

  if (error) return { error: "Failed to update status" };
  return { success: true };
}

export async function getApprovedRequirements(page = 1, pageSize = 10) {
  const supabase = await createSupabaseAdminClient();
  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;

  const { data, error, count } = await supabase
    .from("requirement_submissions")
    .select("*", { count: "exact" })
    .eq("status", "approved")
    .order("created_at", { ascending: false })
    .range(from, to);

  if (error) return { error: "Failed to fetch job postings" };

  return {
    postings: data as RequirementSubmission[],
    totalPages: Math.ceil((count || 0) / pageSize),
    total: count || 0,
  };
}

// ============================================
// RESUME SUBMISSIONS (Job Applications)
// ============================================

export async function getAllResumeSubmissions(status?: string) {
  const session = await requireAdmin();
  if (!session) return { error: "Unauthorized" };

  const supabase = await createSupabaseAdminClient();

  let query = supabase
    .from("resume_submissions")
    .select("*")
    .order("created_at", { ascending: false });

  if (status) {
    query = query.eq("status", status);
  }

  const { data, error } = await query;

  if (error) return { error: "Failed to fetch resume submissions" };
  return { submissions: data as ResumeSubmission[] };
}

export async function updateResumeStatus(
  id: string,
  status: "approved" | "rejected",
) {
  const session = await requireAdmin();
  if (!session) return { error: "Unauthorized" };

  const supabase = await createSupabaseAdminClient();

  const { error } = await supabase
    .from("resume_submissions")
    .update({ status })
    .eq("id", id);

  if (error) return { error: "Failed to update status" };
  return { success: true };
}

export async function getApprovedResumes(page = 1, pageSize = 10) {
  const supabase = await createSupabaseAdminClient();
  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;

  const { data, error, count } = await supabase
    .from("resume_submissions")
    .select("*", { count: "exact" })
    .eq("status", "approved")
    .order("created_at", { ascending: false })
    .range(from, to);

  if (error) return { error: "Failed to fetch candidates" };

  return {
    candidates: data as ResumeSubmission[],
    totalPages: Math.ceil((count || 0) / pageSize),
    total: count || 0,
  };
}
