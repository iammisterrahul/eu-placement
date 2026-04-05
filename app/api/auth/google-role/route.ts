import { auth } from "@/lib/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.redirect(new URL("/auth/signin", req.url));
  }

  const role = req.nextUrl.searchParams.get("role");
  if (role && ["job_seeker", "recruiter"].includes(role)) {
    const supabase = await createSupabaseAdminClient();

    // Only update if the user was just created (still default job_seeker role)
    const { data: profile } = await supabase
      .from("profiles")
      .select("role, created_at")
      .eq("id", session.user.id)
      .single();

    if (profile) {
      const createdAt = new Date(profile.created_at).getTime();
      const now = Date.now();
      const isNew = now - createdAt < 60000; // Created within last 60 seconds

      if (isNew && role === "recruiter" && profile.role === "job_seeker") {
        // Switch role to recruiter
        await supabase
          .from("profiles")
          .update({ role: "recruiter" })
          .eq("id", session.user.id);

        // Remove auto-created job_seeker row, create recruiter row
        await supabase
          .from("job_seekers")
          .delete()
          .eq("user_id", session.user.id);
        await supabase.from("recruiters").insert({ user_id: session.user.id });
      }
    }
  }

  return NextResponse.redirect(new URL("/dashboard", req.url));
}
