"use server";

import { auth } from "@/lib/auth";
import { sendApplicationReceivedEmail } from "@/lib/email";
import { createSupabaseAdminClient } from "@/lib/supabase/server";
import { jobApplicationSchema } from "@/lib/validations/schemas";
import { revalidatePath } from "next/cache";

export async function applyToJob(formData: FormData) {
  const session = await auth();
  if (!session?.user || session.user.role !== "job_seeker") {
    return { error: "Only job seekers can apply to jobs" };
  }

  const raw = {
    job_id: formData.get("job_id") as string,
    cover_letter: (formData.get("cover_letter") as string) || undefined,
  };

  const parsed = jobApplicationSchema.safeParse(raw);
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }

  const supabase = await createSupabaseAdminClient();

  // Check if already applied
  const { data: existing } = await supabase
    .from("job_applications")
    .select("id")
    .eq("job_id", parsed.data.job_id)
    .eq("user_id", session.user.id)
    .single();

  if (existing) {
    return { error: "You have already applied to this job" };
  }

  // Get user's resume URL
  const { data: seeker } = await supabase
    .from("job_seekers")
    .select("resume_url")
    .eq("user_id", session.user.id)
    .single();

  if (!seeker?.resume_url) {
    return { error: "Please upload your resume before applying" };
  }

  const { error: insertError } = await supabase
    .from("job_applications")
    .insert({
      job_id: parsed.data.job_id,
      user_id: session.user.id,
      resume_url: seeker.resume_url,
      cover_letter: parsed.data.cover_letter || null,
      status: "applied",
    });

  if (insertError) {
    return { error: "Failed to submit application" };
  }

  // Notify recruiter (non-blocking)
  const { data: job } = await supabase
    .from("jobs")
    .select("title, recruiter:recruiters(profile:profiles(email, full_name))")
    .eq("id", parsed.data.job_id)
    .single();

  if (job?.recruiter) {
    const recruiter = job.recruiter as unknown as {
      profile: { email: string; full_name: string };
    };
    sendApplicationReceivedEmail(
      recruiter.profile.email,
      recruiter.profile.full_name,
      session.user.name || "A candidate",
      job.title,
    ).catch(() => {});
  }

  revalidatePath(`/jobs`);
  return { success: true };
}

export async function getMyApplications() {
  const session = await auth();
  if (!session?.user) return { error: "Unauthorized" };

  const supabase = await createSupabaseAdminClient();

  const { data, error } = await supabase
    .from("job_applications")
    .select(`*, job:jobs(*)`)
    .eq("user_id", session.user.id)
    .order("created_at", { ascending: false });

  if (error) return { error: "Failed to fetch applications" };
  return { applications: data };
}

export async function getJobApplications(jobId: string) {
  const session = await auth();
  if (!session?.user || !["recruiter", "admin"].includes(session.user.role)) {
    return { error: "Unauthorized" };
  }

  const supabase = await createSupabaseAdminClient();

  const { data, error } = await supabase
    .from("job_applications")
    .select(`*, profile:profiles(*, job_seeker:job_seekers(*))`)
    .eq("job_id", jobId)
    .order("created_at", { ascending: false });

  if (error) return { error: "Failed to fetch applications" };

  // Flatten: extract job_seeker from nested profile to top level
  // so consumers get { profile: {...}, job_seeker: {...} } as before
  /* eslint-disable @typescript-eslint/no-explicit-any */
  const applications = (data ?? []).map((app: any) => {
    const profile = app.profile;
    if (!profile) return { ...app, profile: null, job_seeker: null };
    const { job_seeker: js, ...profileRest } = profile;
    const jobSeeker = Array.isArray(js) ? (js[0] ?? null) : (js ?? null);
    return { ...app, profile: profileRest, job_seeker: jobSeeker };
  });
  /* eslint-enable @typescript-eslint/no-explicit-any */

  return { applications };
}

export async function updateApplicationStatus(
  applicationId: string,
  status: "shortlisted" | "rejected",
  rejectionMessage?: string,
) {
  const session = await auth();
  if (!session?.user || !["recruiter", "admin"].includes(session.user.role)) {
    return { error: "Unauthorized" };
  }

  const supabase = await createSupabaseAdminClient();

  const updateData: Record<string, unknown> = { status };
  if (status === "rejected" && rejectionMessage) {
    updateData.rejection_message = rejectionMessage;
  }

  const { error } = await supabase
    .from("job_applications")
    .update(updateData)
    .eq("id", applicationId);

  if (error) return { error: "Failed to update application" };

  revalidatePath("/dashboard");
  return { success: true };
}

export async function markApplicationViewed(applicationId: string) {
  const session = await auth();
  if (!session?.user || !["recruiter", "admin"].includes(session.user.role)) {
    return { error: "Unauthorized" };
  }

  const supabase = await createSupabaseAdminClient();

  const { error } = await supabase
    .from("job_applications")
    .update({ viewed_at: new Date().toISOString() })
    .eq("id", applicationId)
    .is("viewed_at", null);

  if (error) return { error: "Failed to mark as viewed" };
  return { success: true };
}
