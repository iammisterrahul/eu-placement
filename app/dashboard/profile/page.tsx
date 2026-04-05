"use client";

import Avatar from "@/app/_components/ui/Avatar";
import {
  getProfile,
  updateJobSeekerProfile,
  updateRecruiterProfile,
} from "@/lib/actions/profile";
import { uploadAvatar, uploadCompanyLogo, uploadResume } from "@/lib/actions/upload";
import { useFormAction } from "@/lib/hooks/useFormAction";
import { useSession } from "next-auth/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function ProfilePage() {
  const { data: session, status } = useSession();
  const [profile, setProfile] = useState<Record<string, unknown> | null>(null);
  const [loading, setLoading] = useState(true);
  const [avatarDragging, setAvatarDragging] = useState(false);
  const [resumeDragging, setResumeDragging] = useState(false);
  const [logoDragging, setLogoDragging] = useState(false);

  useEffect(() => {
    getProfile().then((data) => {
      setProfile(data);
      setLoading(false);
    });
  }, []);

  const role = session?.user?.role;

  const seekerForm = useFormAction(updateJobSeekerProfile, "Profile updated!");
  const recruiterForm = useFormAction(updateRecruiterProfile, "Profile updated!");

  const handleFileUpload = async (
    file: File,
    uploadFn: (fd: FormData) => Promise<{ success?: boolean; error?: string }>,
    successMsg: string,
  ) => {
    const fd = new FormData();
    fd.set("file", file);
    const result = await uploadFn(fd);
    if (result.success) {
      toast.success(successMsg);
      getProfile().then(setProfile);
    }
    if (result.error) toast.error(result.error);
  };

  if (loading || status === "loading") {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl lg:text-[28px] font-bold text-foreground">
          My Profile
        </h1>
        <p className="text-foreground/60 text-sm mt-1">
          Manage your personal information and uploads.
        </p>
      </div>

      {/* Avatar Section */}
      <div className="bg-white rounded-2xl border border-primary/10 p-6 mb-6">
        <h2 className="text-base font-semibold text-foreground mb-4">Profile Photo</h2>
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
          <Avatar
            src={(profile as Record<string, string | null>)?.avatar_url}
            name={session?.user?.name || "User"}
            size="lg"
          />
          <div
            className={`flex-1 w-full border-2 border-dashed rounded-xl p-5 text-center transition-colors cursor-pointer ${
              avatarDragging
                ? "border-primary bg-primary/5"
                : "border-primary/20 hover:border-primary/40 bg-secondary/50"
            }`}
            onDragOver={(e) => { e.preventDefault(); setAvatarDragging(true); }}
            onDragLeave={() => setAvatarDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setAvatarDragging(false);
              const file = e.dataTransfer.files[0];
              if (file) handleFileUpload(file, uploadAvatar, "Avatar updated!");
            }}
            onClick={() => document.getElementById("avatar-input")?.click()}
          >
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-2">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="17 8 12 3 7 8" />
                <line x1="12" y1="3" x2="12" y2="15" />
              </svg>
            </div>
            <p className="text-sm font-medium text-foreground/70">
              Drag & drop or <span className="text-primary font-semibold">click to upload</span>
            </p>
            <p className="text-xs text-foreground/40 mt-1">JPG, PNG, WebP · Max 2MB</p>
            <input
              id="avatar-input"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleFileUpload(file, uploadAvatar, "Avatar updated!");
                e.target.value = "";
              }}
            />
          </div>
        </div>
      </div>

      {role === "job_seeker" && (
        <>
          {/* Job Seeker Form */}
          <div className="bg-white rounded-2xl border border-primary/10 p-6 mb-6">
            <h2 className="text-base font-semibold text-foreground mb-5">Personal Information</h2>
            <form onSubmit={seekerForm.handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-4">
                <FormField
                  label="Phone"
                  name="phone"
                  type="tel"
                  required
                  defaultValue={
                    (profile as Record<string, { phone?: string }> | null)
                      ?.job_seeker?.phone || ""
                  }
                />
                <FormField
                  label="Designation"
                  name="designation"
                  defaultValue={
                    (profile as Record<string, { designation?: string }> | null)
                      ?.job_seeker?.designation || ""
                  }
                />
                <div className="sm:col-span-2">
                  <FormField
                    label="Skills (comma-separated)"
                    name="skills"
                    required
                    defaultValue={
                      (profile as Record<string, { skills?: string[] }> | null)
                        ?.job_seeker?.skills?.join(", ") || ""
                    }
                  />
                </div>
                <FormField
                  label="Years of Experience"
                  name="experience"
                  type="number"
                  defaultValue={String(
                    (profile as Record<string, { experience?: number }> | null)
                      ?.job_seeker?.experience || 0
                  )}
                />
                <FormField
                  label="Portfolio URL"
                  name="portfolio_url"
                  type="url"
                  defaultValue={
                    (profile as Record<string, { portfolio_url?: string }> | null)
                      ?.job_seeker?.portfolio_url || ""
                  }
                />
                <div className="sm:col-span-2">
                  <FormField
                    label="LinkedIn URL"
                    name="linkedin_url"
                    type="url"
                    defaultValue={
                      (profile as Record<string, { linkedin_url?: string }> | null)
                        ?.job_seeker?.linkedin_url || ""
                    }
                  />
                </div>
              </div>
              <div className="mt-6 pt-5 border-t border-primary/10">
                <button
                  type="submit"
                  disabled={seekerForm.isPending}
                  className="bg-primary text-white rounded-xl px-6 py-2.5 text-sm font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50"
                >
                  {seekerForm.isPending ? "Saving..." : "Save Profile"}
                </button>
              </div>
            </form>
          </div>

          {/* Resume Upload */}
          <div className="bg-white rounded-2xl border border-primary/10 p-6 mb-6">
            <h2 className="text-base font-semibold text-foreground mb-4">Resume</h2>
            <div
              className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors cursor-pointer ${
                resumeDragging
                  ? "border-primary bg-primary/5"
                  : "border-primary/20 hover:border-primary/40 bg-secondary/50"
              }`}
              onDragOver={(e) => { e.preventDefault(); setResumeDragging(true); }}
              onDragLeave={() => setResumeDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setResumeDragging(false);
                const file = e.dataTransfer.files[0];
                if (file) handleFileUpload(file, uploadResume, "Resume uploaded!");
              }}
              onClick={() => document.getElementById("resume-input")?.click()}
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="12" y1="18" x2="12" y2="12" />
                  <polyline points="9 15 12 12 15 15" />
                </svg>
              </div>
              <p className="text-sm font-medium text-foreground/70">
                Drag & drop your resume or <span className="text-primary font-semibold">browse files</span>
              </p>
              <p className="text-xs text-foreground/40 mt-1">PDF, DOC, DOCX · Max 5MB</p>
              <input
                id="resume-input"
                type="file"
                accept=".pdf,.doc,.docx"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleFileUpload(file, uploadResume, "Resume uploaded!");
                  e.target.value = "";
                }}
              />
            </div>
            {(profile as Record<string, { resume_url?: string }> | null)?.job_seeker?.resume_url && (
              <p className="text-xs text-green-600 mt-3 flex items-center gap-1.5">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Resume uploaded
              </p>
            )}
          </div>
        </>
      )}

      {role === "recruiter" && (
        <>
          {/* Recruiter Form */}
          <div className="bg-white rounded-2xl border border-primary/10 p-6 mb-6">
            <h2 className="text-base font-semibold text-foreground mb-5">Company Information</h2>
            <form onSubmit={recruiterForm.handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-4">
                <FormField
                  label="Company Name"
                  name="company_name"
                  required
                  defaultValue={
                    (profile as Record<string, { company_name?: string }> | null)
                      ?.recruiter?.company_name || ""
                  }
                />
                <FormField
                  label="Company Website"
                  name="company_website"
                  type="url"
                  defaultValue={
                    (profile as Record<string, { company_website?: string }> | null)
                      ?.recruiter?.company_website || ""
                  }
                />
                <div className="sm:col-span-2">
                  <label className="block text-foreground/80 text-sm font-medium mb-1.5">
                    Company Description
                  </label>
                  <textarea
                    name="company_description"
                    defaultValue={
                      (profile as Record<string, { company_description?: string }> | null)
                        ?.recruiter?.company_description || ""
                    }
                    className="w-full rounded-xl bg-white border border-primary/20 focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none px-4 py-3 text-sm font-normal h-28 resize-none text-foreground transition-all"
                  />
                </div>
              </div>
              <div className="mt-6 pt-5 border-t border-primary/10">
                <button
                  type="submit"
                  disabled={recruiterForm.isPending}
                  className="bg-primary text-white rounded-xl px-6 py-2.5 text-sm font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50"
                >
                  {recruiterForm.isPending ? "Saving..." : "Save Profile"}
                </button>
              </div>
            </form>
          </div>

          {/* Company Logo Upload */}
          <div className="bg-white rounded-2xl border border-primary/10 p-6 mb-6">
            <h2 className="text-base font-semibold text-foreground mb-4">Company Logo</h2>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
              {(profile as Record<string, Record<string, string> | null>)?.recruiter?.company_logo_url ? (
                <Image
                  src={(profile as Record<string, Record<string, string>>).recruiter.company_logo_url}
                  alt="Company logo"
                  width={72}
                  height={72}
                  className="w-18 h-18 rounded-xl object-cover border border-primary/20"
                />
              ) : (
                <div className="w-18 h-18 rounded-xl bg-secondary flex items-center justify-center text-foreground/30">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="2" y="3" width="20" height="18" rx="2" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <path d="m21 15-5-5L5 21" />
                  </svg>
                </div>
              )}
              <div
                className={`flex-1 w-full border-2 border-dashed rounded-xl p-5 text-center transition-colors cursor-pointer ${
                  logoDragging
                    ? "border-primary bg-primary/5"
                    : "border-primary/20 hover:border-primary/40 bg-secondary/50"
                }`}
                onDragOver={(e) => { e.preventDefault(); setLogoDragging(true); }}
                onDragLeave={() => setLogoDragging(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setLogoDragging(false);
                  const file = e.dataTransfer.files[0];
                  if (file) handleFileUpload(file, uploadCompanyLogo, "Logo updated!");
                }}
                onClick={() => document.getElementById("logo-input")?.click()}
              >
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-2">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="17 8 12 3 7 8" />
                    <line x1="12" y1="3" x2="12" y2="15" />
                  </svg>
                </div>
                <p className="text-sm font-medium text-foreground/70">
                  Drag & drop or <span className="text-primary font-semibold">click to upload</span>
                </p>
                <p className="text-xs text-foreground/40 mt-1">JPG, PNG, WebP · Max 2MB</p>
                <input
                  id="logo-input"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleFileUpload(file, uploadCompanyLogo, "Logo updated!");
                    e.target.value = "";
                  }}
                />
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function FormField({
  label,
  name,
  type = "text",
  required,
  defaultValue,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  defaultValue?: string;
}) {
  return (
    <div>
      <label className="block text-foreground/80 text-sm font-medium mb-1.5">
        {label}
        {required && <span className="text-red-400 ml-0.5">*</span>}
      </label>
      <input
        type={type}
        name={name}
        required={required}
        defaultValue={defaultValue}
        className="w-full rounded-xl bg-white border border-primary/20 focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none h-11 px-4 text-sm font-normal text-foreground transition-all"
      />
    </div>
  );
}
