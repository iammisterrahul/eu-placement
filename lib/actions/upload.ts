"use server";

import { auth } from "@/lib/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/server";

const ACCEPTED_MIME_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];
const MAX_SIZE = 5 * 1024 * 1024; // 5MB

export async function uploadResume(formData: FormData) {
  const session = await auth();
  if (!session?.user) {
    return { error: "Unauthorized" };
  }

  const file = formData.get("file") as File | null;
  if (!file || file.size === 0) {
    return { error: "No file provided" };
  }

  // Validate MIME type
  if (!ACCEPTED_MIME_TYPES.includes(file.type)) {
    return { error: "Only PDF, DOC, and DOCX files are accepted" };
  }

  // Validate size
  if (file.size > MAX_SIZE) {
    return { error: "File size must be under 5MB" };
  }

  const ext = file.name.split(".").pop()?.toLowerCase();
  if (!ext || !["pdf", "doc", "docx"].includes(ext)) {
    return { error: "Invalid file extension" };
  }

  const fileName = `${session.user.id}/${crypto.randomUUID()}.${ext}`;

  const supabase = await createSupabaseAdminClient();

  const { error: uploadError } = await supabase.storage
    .from("resumes")
    .upload(fileName, file, {
      contentType: file.type,
      upsert: false,
    });

  if (uploadError) {
    return { error: "Failed to upload file" };
  }

  // Update job seeker profile with resume URL
  if (session.user.role === "job_seeker") {
    await supabase
      .from("job_seekers")
      .upsert(
        { user_id: session.user.id, resume_url: fileName },
        { onConflict: "user_id" },
      );
  }

  return { success: true, path: fileName };
}

const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_IMAGE_SIZE = 2 * 1024 * 1024; // 2MB

export async function uploadAvatar(formData: FormData) {
  const session = await auth();
  if (!session?.user) {
    return { error: "Unauthorized" };
  }

  const file = formData.get("file") as File | null;
  if (!file || file.size === 0) {
    return { error: "No file provided" };
  }

  if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
    return { error: "Only JPEG, PNG, and WebP images are accepted" };
  }

  if (file.size > MAX_IMAGE_SIZE) {
    return { error: "Image must be under 2MB" };
  }

  const ext = file.name.split(".").pop()?.toLowerCase();
  if (!ext || !["jpg", "jpeg", "png", "webp"].includes(ext)) {
    return { error: "Invalid file extension" };
  }

  const fileName = `avatars/${session.user.id}/${crypto.randomUUID()}.${ext}`;
  const supabase = await createSupabaseAdminClient();

  const { error: uploadError } = await supabase.storage
    .from("media")
    .upload(fileName, file, {
      contentType: file.type,
      upsert: false,
    });

  if (uploadError) {
    console.error("Avatar upload error:", uploadError);
    return { error: `Failed to upload image: ${uploadError.message}` };
  }

  // Get public URL
  const { data: urlData } = supabase.storage
    .from("media")
    .getPublicUrl(fileName);

  // Update profile
  await supabase
    .from("profiles")
    .update({ avatar_url: urlData.publicUrl })
    .eq("id", session.user.id);

  return { success: true, url: urlData.publicUrl };
}

export async function uploadCompanyLogo(formData: FormData) {
  const session = await auth();
  if (!session?.user || !["recruiter", "admin"].includes(session.user.role)) {
    return { error: "Unauthorized" };
  }

  const file = formData.get("file") as File | null;
  if (!file || file.size === 0) {
    return { error: "No file provided" };
  }

  if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
    return { error: "Only JPEG, PNG, and WebP images are accepted" };
  }

  if (file.size > MAX_IMAGE_SIZE) {
    return { error: "Image must be under 2MB" };
  }

  const ext = file.name.split(".").pop()?.toLowerCase();
  if (!ext || !["jpg", "jpeg", "png", "webp"].includes(ext)) {
    return { error: "Invalid file extension" };
  }

  const fileName = `logos/${session.user.id}/${crypto.randomUUID()}.${ext}`;
  const supabase = await createSupabaseAdminClient();

  const { error: uploadError } = await supabase.storage
    .from("media")
    .upload(fileName, file, {
      contentType: file.type,
      upsert: false,
    });

  if (uploadError) {
    console.error("Logo upload error:", uploadError);
    return { error: `Failed to upload logo: ${uploadError.message}` };
  }

  const { data: urlData } = supabase.storage
    .from("media")
    .getPublicUrl(fileName);

  // Update recruiter
  const { error: dbError } = await supabase
    .from("recruiters")
    .update({ company_logo_url: urlData.publicUrl })
    .eq("user_id", session.user.id);

  if (dbError) {
    console.error("Logo DB update error:", dbError);
    return { error: `Failed to save logo: ${dbError.message}` };
  }

  return { success: true, url: urlData.publicUrl };
}

export async function getSignedResumeUrl(path: string) {
  const session = await auth();
  if (!session?.user) {
    return { error: "Unauthorized" };
  }

  const supabase = await createSupabaseAdminClient();

  const { data, error } = await supabase.storage
    .from("resumes")
    .createSignedUrl(path, 3600); // 1 hour expiry

  if (error || !data) {
    return { error: "Failed to generate URL" };
  }

  return { url: data.signedUrl };
}
