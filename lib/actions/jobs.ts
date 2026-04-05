"use server";

import { auth } from "@/lib/auth";
import { sendJobApprovedEmail, sendJobPostedEmail } from "@/lib/email";
import { sanitizeHtml } from "@/lib/sanitize";
import { createSupabaseAdminClient } from "@/lib/supabase/server";
import type { Job } from "@/lib/types/database";
import { createJobSchema } from "@/lib/validations/schemas";
import { revalidatePath } from "next/cache";
import slugify from "slugify";

export async function createJob(formData: FormData) {
  const session = await auth();
  if (!session?.user || !["recruiter", "admin"].includes(session.user.role)) {
    return { error: "Unauthorized" };
  }

  const raw = {
    title: formData.get("title") as string,
    description: formData.get("description") as string,
    location: formData.get("location") as string,
    job_type: formData.get("job_type") as string,
    salary_min: formData.get("salary_min")
      ? Number(formData.get("salary_min"))
      : undefined,
    salary_max: formData.get("salary_max")
      ? Number(formData.get("salary_max"))
      : undefined,
    experience_required: formData.get("experience_required")
      ? Number(formData.get("experience_required"))
      : undefined,
    skills_required: formData.get("skills_required")
      ? (formData.get("skills_required") as string)
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean)
      : [],
    candidates: (formData.get("candidates") as string) || undefined,
    employment_contract:
      (formData.get("employment_contract") as string) || undefined,
    work_location: (formData.get("work_location") as string) || undefined,
    registration_city:
      (formData.get("registration_city") as string) || undefined,
  };

  const parsed = createJobSchema.safeParse(raw);
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }

  const supabase = await createSupabaseAdminClient();

  // Get recruiter ID
  const { data: recruiter } = await supabase
    .from("recruiters")
    .select("id")
    .eq("user_id", session.user.id)
    .single();

  if (!recruiter) {
    return { error: "Please complete your recruiter profile first" };
  }

  // Sanitize description HTML
  const sanitizedDescription = sanitizeHtml(parsed.data.description);

  // Generate unique slug
  const baseSlug = slugify(parsed.data.title, { lower: true, strict: true });
  const timestamp = Date.now().toString(36);
  const slug = `${baseSlug}-${timestamp}`;

  const { error: insertError } = await supabase.from("jobs").insert({
    recruiter_id: recruiter.id,
    title: parsed.data.title,
    slug,
    description: sanitizedDescription,
    location: parsed.data.location,
    job_type: parsed.data.job_type,
    salary_min: parsed.data.salary_min || null,
    salary_max: parsed.data.salary_max || null,
    experience_required: parsed.data.experience_required || null,
    skills_required: parsed.data.skills_required,
    candidates: parsed.data.candidates || null,
    employment_contract: parsed.data.employment_contract || null,
    work_location: parsed.data.work_location || null,
    registration_city: parsed.data.registration_city || null,
    status: "pending",
    is_active: true,
  });

  if (insertError) {
    return { error: "Failed to create job posting" };
  }

  // Send email notification to recruiter (non-blocking)
  sendJobPostedEmail(
    session.user.email || "",
    session.user.name || "",
    parsed.data.title,
  ).catch(() => {});

  revalidatePath("/dashboard/jobs");
  return { success: true };
}

export async function getApprovedJobs(page = 1, limit = 10) {
  const supabase = await createSupabaseAdminClient();
  const offset = (page - 1) * limit;

  const { data, error, count } = await supabase
    .from("jobs")
    .select(`*, recruiter:recruiters(*, profile:profiles(*))`, {
      count: "exact",
    })
    .eq("status", "approved")
    .eq("is_active", true)
    .order("created_at", { ascending: false })
    .range(offset, offset + limit - 1);

  if (error) {
    console.error("getApprovedJobs error:", error);
    return { error: "Failed to fetch jobs" };
  }

  return {
    jobs: data as unknown as (Job & {
      recruiter: { company_name: string; company_logo_url: string | null };
    })[],
    total: count || 0,
    page,
    totalPages: Math.ceil((count || 0) / limit),
  };
}

export async function getRecentApprovedJobs(limit = 4) {
  const supabase = await createSupabaseAdminClient();

  const { data, error } = await supabase
    .from("jobs")
    .select(
      "id, title, slug, candidates, employment_contract, work_location, registration_city",
    )
    .eq("status", "approved")
    .eq("is_active", true)
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) {
    console.error("getRecentApprovedJobs error:", error);
    return [];
  }

  return data ?? [];
}

export async function getJobBySlug(slug: string) {
  const supabase = await createSupabaseAdminClient();

  const { data, error } = await supabase
    .from("jobs")
    .select(`*, recruiter:recruiters(*, profile:profiles(*))`)
    .eq("slug", slug)
    .eq("status", "approved")
    .eq("is_active", true)
    .single();

  if (error || !data) {
    return null;
  }

  return data;
}

export async function getRecruiterJobs() {
  const session = await auth();
  if (!session?.user) return { error: "Unauthorized" };

  const supabase = await createSupabaseAdminClient();

  const { data: recruiter } = await supabase
    .from("recruiters")
    .select("id")
    .eq("user_id", session.user.id)
    .single();

  if (!recruiter) return { jobs: [] };

  const { data, error } = await supabase
    .from("jobs")
    .select("*, job_applications(id)")
    .eq("recruiter_id", recruiter.id)
    .order("created_at", { ascending: false });

  if (error) return { error: "Failed to fetch jobs" };

  const jobs = (data ?? []).map((job) => ({
    ...job,
    application_count: Array.isArray(job.job_applications)
      ? job.job_applications.length
      : 0,
    job_applications: undefined,
  }));

  return { jobs: jobs as (Job & { application_count: number })[] };
}

// Admin actions
export async function getAllJobs(status?: string) {
  const session = await auth();
  if (!session?.user || session.user.role !== "admin") {
    return { error: "Unauthorized" };
  }

  const supabase = await createSupabaseAdminClient();

  let query = supabase
    .from("jobs")
    .select(`*, recruiter:recruiters(*, profile:profiles(*))`)
    .order("created_at", { ascending: false });

  if (status) {
    query = query.eq("status", status);
  }

  const { data, error } = await query;

  if (error) return { error: "Failed to fetch jobs" };
  return { jobs: data };
}

export async function updateJobStatus(
  jobId: string,
  status: "approved" | "rejected",
) {
  const session = await auth();
  if (!session?.user || session.user.role !== "admin") {
    return { error: "Unauthorized" };
  }

  const supabase = await createSupabaseAdminClient();

  const { error } = await supabase
    .from("jobs")
    .update({ status })
    .eq("id", jobId);

  if (error) return { error: "Failed to update job status" };

  // Send approval email to recruiter (non-blocking)
  if (status === "approved") {
    const { data: job } = await supabase
      .from("jobs")
      .select(
        "title, recruiter:recruiters(user_id, profile:profiles(email, full_name))",
      )
      .eq("id", jobId)
      .single();

    if (job?.recruiter) {
      const recruiter = job.recruiter as unknown as {
        profile: { email: string; full_name: string };
      };
      sendJobApprovedEmail(
        recruiter.profile.email,
        recruiter.profile.full_name,
        job.title,
      ).catch(() => {});
    }
  }

  revalidatePath("/dashboard/admin");
  revalidatePath("/jobs");
  revalidatePath("/");
  return { success: true };
}
