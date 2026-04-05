"use server";

import { checkRateLimit } from "@/lib/rate-limit";
import { createSupabaseAdminClient } from "@/lib/supabase/server";
import {
  contactSchema,
  requirementSubmissionSchema,
  resumeSubmissionSchema,
} from "@/lib/validations/schemas";
import { headers } from "next/headers";

async function getClientIp() {
  const headersList = await headers();
  return (
    headersList.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    headersList.get("x-real-ip") ||
    "unknown"
  );
}

async function verifyCaptcha(token: string): Promise<boolean> {
  if (!process.env.RECAPTCHA_SECRET_KEY) return true; // Skip if not configured

  const response = await fetch(
    "https://www.google.com/recaptcha/api/siteverify",
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: `secret=${process.env.RECAPTCHA_SECRET_KEY}&response=${token}`,
    },
  );

  const data = await response.json();
  return data.success === true;
}

export async function submitResumeForm(formData: FormData) {
  // Rate limit
  const ip = await getClientIp();
  const { success: rateLimitOk } = await checkRateLimit(`resume-form:${ip}`);
  if (!rateLimitOk) {
    return { error: "Too many submissions. Please try again later." };
  }

  // Honeypot check
  const honeypot = formData.get("website") as string;
  if (honeypot) {
    return { success: true }; // Silently accept to fool bots
  }

  // Captcha
  const captchaToken = formData.get("captchaToken") as string;
  if (captchaToken) {
    const captchaValid = await verifyCaptcha(captchaToken);
    if (!captchaValid) {
      return { error: "Captcha verification failed" };
    }
  }

  const raw = {
    name: formData.get("name") as string,
    email: formData.get("email") as string,
    phone: formData.get("phone") as string,
    designation: (formData.get("designation") as string) || undefined,
  };

  const parsed = resumeSubmissionSchema.safeParse(raw);
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }

  const supabase = await createSupabaseAdminClient();

  // Handle file upload if present
  let resumeUrl: string | null = null;
  const file = formData.get("resume") as File | null;
  if (file && file.size > 0) {
    // Validate file
    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];
    if (!allowedTypes.includes(file.type)) {
      return { error: "Only PDF, DOC, and DOCX files are accepted" };
    }
    if (file.size > 5 * 1024 * 1024) {
      return { error: "File size must be under 5MB" };
    }

    const ext = file.name.split(".").pop();
    const fileName = `${crypto.randomUUID()}.${ext}`;

    // Ensure the bucket exists
    const { data: buckets } = await supabase.storage.listBuckets();
    if (!buckets?.find((b) => b.name === "resumes")) {
      await supabase.storage.createBucket("resumes", {
        public: false,
        fileSizeLimit: 5 * 1024 * 1024,
        allowedMimeTypes: [
          "application/pdf",
          "application/msword",
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        ],
      });
    }

    const { error: uploadError } = await supabase.storage
      .from("resumes")
      .upload(`submissions/${fileName}`, file, {
        contentType: file.type,
        upsert: false,
      });

    if (uploadError) {
      console.error("Resume upload error:", uploadError.message);
      return { error: "Failed to upload resume. Please try again." };
    }

    resumeUrl = `submissions/${fileName}`;
  }

  // Store form submission (pending admin approval)
  const { error: insertError } = await supabase
    .from("resume_submissions")
    .insert({
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone,
      designation: parsed.data.designation || null,
      resume_url: resumeUrl,
      status: "pending",
    });

  if (insertError) {
    console.error("Resume insert error:", insertError.message, insertError.code);

    // Retry without status column if it doesn't exist yet
    const { error: retryError } = await supabase
      .from("resume_submissions")
      .insert({
        name: parsed.data.name,
        email: parsed.data.email,
        phone: parsed.data.phone,
        designation: parsed.data.designation || null,
        resume_url: resumeUrl,
      });

    if (retryError) {
      console.error("Resume retry error:", retryError.message, retryError.code);
      return { error: "Failed to submit form. Please try again later." };
    }
  }

  return { success: true };
}

export async function submitRequirementForm(formData: FormData) {
  // Rate limit
  const ip = await getClientIp();
  const { success: rateLimitOk } = await checkRateLimit(
    `requirement-form:${ip}`,
  );
  if (!rateLimitOk) {
    return { error: "Too many submissions. Please try again later." };
  }

  // Honeypot
  const honeypot = formData.get("website") as string;
  if (honeypot) {
    return { success: true };
  }

  // Captcha
  const captchaToken = formData.get("captchaToken") as string;
  if (captchaToken) {
    const captchaValid = await verifyCaptcha(captchaToken);
    if (!captchaValid) {
      return { error: "Captcha verification failed" };
    }
  }

  const raw = {
    name: formData.get("name") as string,
    email: formData.get("email") as string,
    phone: formData.get("phone") as string,
    designation: (formData.get("designation") as string) || undefined,
    details: formData.get("details") as string,
  };

  const parsed = requirementSubmissionSchema.safeParse(raw);
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }

  const supabase = await createSupabaseAdminClient();

  const { error: insertError } = await supabase
    .from("requirement_submissions")
    .insert({
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone,
      designation: parsed.data.designation || null,
      details: parsed.data.details,
      status: "pending",
    });

  if (insertError) {
    console.error("Requirement insert error:", insertError.message, insertError.code);

    // Retry without status column if it doesn't exist yet
    const { error: retryError } = await supabase
      .from("requirement_submissions")
      .insert({
        name: parsed.data.name,
        email: parsed.data.email,
        phone: parsed.data.phone,
        designation: parsed.data.designation || null,
        details: parsed.data.details,
      });

    if (retryError) {
      console.error("Requirement retry error:", retryError.message, retryError.code);
      return { error: "Failed to submit form. Please try again later." };
    }
  }

  return { success: true };
}

export async function submitContactForm(formData: FormData) {
  // Rate limit
  const ip = await getClientIp();
  const { success: rateLimitOk } = await checkRateLimit(`contact-form:${ip}`);
  if (!rateLimitOk) {
    return { error: "Too many submissions. Please try again later." };
  }

  // Honeypot
  const honeypot = formData.get("website") as string;
  if (honeypot) {
    return { success: true };
  }

  // Captcha
  const captchaToken = formData.get("captchaToken") as string;
  if (captchaToken) {
    const captchaValid = await verifyCaptcha(captchaToken);
    if (!captchaValid) {
      return { error: "Captcha verification failed" };
    }
  }

  const raw = {
    name: formData.get("name") as string,
    email: formData.get("email") as string,
    phone: formData.get("phone") as string,
    message: formData.get("message") as string,
  };

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }

  const supabase = await createSupabaseAdminClient();

  const { error: insertError } = await supabase
    .from("contact_submissions")
    .insert({
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone,
      message: parsed.data.message,
    });

  if (insertError) {
    return { error: "Failed to submit form" };
  }

  return { success: true };
}
