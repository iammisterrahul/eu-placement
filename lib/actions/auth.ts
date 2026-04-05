"use server";

import { signIn } from "@/lib/auth";
import { sendWelcomeEmail } from "@/lib/email";
import { createSupabaseAdminClient } from "@/lib/supabase/server";
import { signInSchema, signUpSchema } from "@/lib/validations/schemas";
import bcrypt from "bcryptjs";
import { AuthError } from "next-auth";

export async function signUpAction(formData: FormData) {
  const raw = {
    fullName: formData.get("fullName") as string,
    email: formData.get("email") as string,
    password: formData.get("password") as string,
    role: formData.get("role") as string,
  };

  const parsed = signUpSchema.safeParse(raw);
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }

  const { fullName, email, password, role } = parsed.data;

  const supabase = await createSupabaseAdminClient();

  // Check if email already exists
  const { data: existing } = await supabase
    .from("profiles")
    .select("id")
    .eq("email", email)
    .single();

  if (existing) {
    return { error: "An account with this email already exists" };
  }

  const passwordHash = await bcrypt.hash(password, 12);

  const { data: newProfile, error: insertError } = await supabase
    .from("profiles")
    .insert({
      full_name: fullName,
      email,
      role,
      password_hash: passwordHash,
    })
    .select("id")
    .single();

  if (insertError || !newProfile) {
    return { error: "Failed to create account. Please try again." };
  }

  // Create role-specific row
  if (role === "recruiter") {
    await supabase.from("recruiters").insert({ user_id: newProfile.id });
  } else if (role === "job_seeker") {
    await supabase.from("job_seekers").insert({ user_id: newProfile.id });
  }

  // Send welcome email (non-blocking)
  sendWelcomeEmail(fullName, email).catch(() => {});

  // Auto sign-in after registration
  try {
    await signIn("credentials", {
      email,
      password,
      redirect: false,
    });
    return { success: true, redirect: "/dashboard" };
  } catch (e) {
    if (e instanceof AuthError) {
      return {
        error: "Account created but sign-in failed. Please sign in manually.",
      };
    }
    throw e;
  }
}

export async function signInAction(formData: FormData) {
  const raw = {
    email: formData.get("email") as string,
    password: formData.get("password") as string,
  };

  const parsed = signInSchema.safeParse(raw);
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }

  try {
    await signIn("credentials", {
      email: parsed.data.email,
      password: parsed.data.password,
      redirect: false,
    });
    return { success: true, redirect: "/dashboard" };
  } catch (e) {
    if (e instanceof AuthError) {
      return { error: "Invalid email or password" };
    }
    throw e;
  }
}

export async function adminCreateRecruiter(formData: FormData) {
  const { auth: getSession } = await import("@/lib/auth");
  const session = await getSession();
  if (!session?.user || session.user.role !== "admin") {
    return { error: "Unauthorized" };
  }

  const fullName = (formData.get("fullName") as string)?.trim();
  const email = (formData.get("email") as string)?.trim();
  const password = (formData.get("password") as string) || "";
  const companyName = (formData.get("companyName") as string)?.trim();

  if (!fullName || fullName.length < 2) {
    return { error: "Name must be at least 2 characters" };
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: "Invalid email address" };
  }
  if (password.length < 8) {
    return { error: "Password must be at least 8 characters" };
  }
  if (!companyName || companyName.length < 2) {
    return { error: "Company name must be at least 2 characters" };
  }

  const supabase = await createSupabaseAdminClient();

  const { data: existing } = await supabase
    .from("profiles")
    .select("id")
    .eq("email", email)
    .single();

  if (existing) {
    return { error: "An account with this email already exists" };
  }

  const passwordHash = await bcrypt.hash(password, 12);

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .insert({
      full_name: fullName,
      email,
      role: "recruiter",
      password_hash: passwordHash,
    })
    .select("id")
    .single();

  if (profileError || !profile) {
    return { error: "Failed to create recruiter account" };
  }

  const { error: recruiterError } = await supabase.from("recruiters").insert({
    user_id: profile.id,
    company_name: companyName,
  });

  if (recruiterError) {
    return { error: "Account created but failed to set up recruiter profile" };
  }

  return { success: true };
}
