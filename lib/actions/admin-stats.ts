"use server";

import { auth } from "@/lib/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/server";

export async function getAdminDashboardStats() {
  const session = await auth();
  if (!session?.user || session.user.role !== "admin") {
    return { error: "Unauthorized" };
  }

  const supabase = await createSupabaseAdminClient();

  // Fetch all data in parallel
  const [
    { count: totalUsers },
    { count: totalJobs },
    { count: totalApplications },
    { data: profiles },
    { data: jobs },
    { data: applications },
  ] = await Promise.all([
    supabase.from("profiles").select("*", { count: "exact", head: true }),
    supabase.from("jobs").select("*", { count: "exact", head: true }),
    supabase
      .from("job_applications")
      .select("*", { count: "exact", head: true }),
    supabase.from("profiles").select("role, created_at"),
    supabase.from("jobs").select("status, created_at"),
    supabase.from("job_applications").select("status, created_at"),
  ]);

  // User role breakdown
  const roleCounts = { job_seeker: 0, recruiter: 0, admin: 0 };
  (profiles ?? []).forEach((p) => {
    if (p.role in roleCounts) roleCounts[p.role as keyof typeof roleCounts]++;
  });

  // Job status breakdown
  const jobStatusCounts = { pending: 0, approved: 0, rejected: 0 };
  (jobs ?? []).forEach((j) => {
    if (j.status in jobStatusCounts)
      jobStatusCounts[j.status as keyof typeof jobStatusCounts]++;
  });

  // Application status breakdown
  const appStatusCounts = { applied: 0, shortlisted: 0, rejected: 0 };
  (applications ?? []).forEach((a) => {
    if (a.status in appStatusCounts)
      appStatusCounts[a.status as keyof typeof appStatusCounts]++;
  });

  // Monthly registrations (last 6 months)
  const monthlyData: {
    month: string;
    users: number;
    jobs: number;
    applications: number;
  }[] = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date();
    d.setMonth(d.getMonth() - i);
    const year = d.getFullYear();
    const month = d.getMonth();
    const label = d.toLocaleDateString("en-US", {
      month: "short",
      year: "2-digit",
    });

    const startOfMonth = new Date(year, month, 1).toISOString();
    const endOfMonth = new Date(year, month + 1, 0, 23, 59, 59).toISOString();

    const usersInMonth = (profiles ?? []).filter(
      (p) => p.created_at >= startOfMonth && p.created_at <= endOfMonth,
    ).length;
    const jobsInMonth = (jobs ?? []).filter(
      (j) => j.created_at >= startOfMonth && j.created_at <= endOfMonth,
    ).length;
    const appsInMonth = (applications ?? []).filter(
      (a) => a.created_at >= startOfMonth && a.created_at <= endOfMonth,
    ).length;

    monthlyData.push({
      month: label,
      users: usersInMonth,
      jobs: jobsInMonth,
      applications: appsInMonth,
    });
  }

  return {
    stats: {
      totalUsers: totalUsers ?? 0,
      totalJobs: totalJobs ?? 0,
      totalApplications: totalApplications ?? 0,
      roleCounts,
      jobStatusCounts,
      appStatusCounts,
      monthlyData,
    },
  };
}
