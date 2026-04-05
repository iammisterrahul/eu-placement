"use client";

import {
    adminUpdateJobSeeker,
    adminUpdateProfile,
    adminUpdateRecruiter,
    getAdminUserDetails,
} from "@/lib/actions/admin-users";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function AdminUserEditPage() {
  const params = useParams();
  const userId = params.userId as string;
  const [profile, setProfile] = useState<Record<string, unknown> | null>(null);
  const [roleData, setRoleData] = useState<Record<string, unknown> | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getAdminUserDetails(userId).then((result) => {
      if ("error" in result) {
        toast.error(result.error as string);
      } else {
        setProfile(result.profile);
        setRoleData(result.roleData);
      }
      setLoading(false);
    });
  }, [userId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-8 h-8 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="text-center py-20">
        <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center mx-auto mb-3">
          <svg className="w-6 h-6 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" /></svg>
        </div>
        <p className="text-foreground/60">User not found.</p>
      </div>
    );
  }

  const role = profile.role as string;

  const handleProfileSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaving(true);
    const fd = new FormData(e.currentTarget);
    const result = await adminUpdateProfile(userId, fd);
    if (result.error) toast.error(result.error);
    else toast.success("Profile updated!");
    setSaving(false);
  };

  const handleRoleDataSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaving(true);
    const fd = new FormData(e.currentTarget);
    const result =
      role === "job_seeker"
        ? await adminUpdateJobSeeker(userId, fd)
        : await adminUpdateRecruiter(userId, fd);
    if (result.error) toast.error(result.error);
    else toast.success("Data updated!");
    setSaving(false);
  };

  return (
    <div className="max-w-3xl mx-auto">
      <Link
        href="/dashboard/admin/users"
        className="inline-flex items-center gap-1.5 text-primary text-sm font-medium hover:underline mb-6"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
        Back to users
      </Link>

      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">
          Edit User
        </h1>
        <p className="text-foreground/50 text-sm mt-1">{profile.full_name as string} &middot; <span className="capitalize">{(role || "").replace("_", " ")}</span></p>
      </div>

      {/* Basic Profile */}
      <div className="bg-white border border-primary/10 rounded-2xl p-6 mb-6 shadow-sm">
        <h2 className="text-base font-semibold text-foreground mb-5 flex items-center gap-2">
          <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
            <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
          </span>
          Basic Information
        </h2>
        <form onSubmit={handleProfileSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-foreground/80 text-sm font-medium mb-1.5">
              Full Name <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              name="full_name"
              defaultValue={profile.full_name as string}
              required
              className="w-full rounded-xl bg-white border border-primary/20 focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none h-11 px-4 text-sm text-foreground transition-all"
            />
          </div>
          <div>
            <label className="block text-foreground/80 text-sm font-medium mb-1.5">
              Email <span className="text-red-400">*</span>
            </label>
            <input
              type="email"
              name="email"
              defaultValue={profile.email as string}
              required
              className="w-full rounded-xl bg-white border border-primary/20 focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none h-11 px-4 text-sm text-foreground transition-all"
            />
          </div>
          <div className="sm:col-span-2 pt-2">
            <button
              type="submit"
              disabled={saving}
              className="bg-primary text-white rounded-xl px-6 py-2.5 text-sm font-medium hover:bg-primary/90 transition-colors disabled:opacity-50"
            >
              {saving ? "Saving..." : "Save Basic Info"}
            </button>
          </div>
        </form>
      </div>

      {/* Job Seeker Details */}
      {role === "job_seeker" && roleData && (
        <div className="bg-white border border-primary/10 rounded-2xl p-6 shadow-sm">
          <h2 className="text-base font-semibold text-foreground mb-5 flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
              <svg className="w-4 h-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
            </span>
            Job Seeker Details
          </h2>
          <form onSubmit={handleRoleDataSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-foreground/80 text-sm font-medium mb-1.5">Phone</label>
              <input
                type="tel"
                name="phone"
                defaultValue={(roleData.phone as string) || ""}
                className="w-full rounded-xl bg-white border border-primary/20 focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none h-11 px-4 text-sm text-foreground transition-all"
              />
            </div>
            <div>
              <label className="block text-foreground/80 text-sm font-medium mb-1.5">Designation</label>
              <input
                type="text"
                name="designation"
                defaultValue={(roleData.designation as string) || ""}
                className="w-full rounded-xl bg-white border border-primary/20 focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none h-11 px-4 text-sm text-foreground transition-all"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-foreground/80 text-sm font-medium mb-1.5">Skills (comma-separated)</label>
              <input
                type="text"
                name="skills"
                defaultValue={
                  Array.isArray(roleData.skills)
                    ? (roleData.skills as string[]).join(", ")
                    : ""
                }
                className="w-full rounded-xl bg-white border border-primary/20 focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none h-11 px-4 text-sm text-foreground transition-all"
              />
            </div>
            <div>
              <label className="block text-foreground/80 text-sm font-medium mb-1.5">Years of Experience</label>
              <input
                type="number"
                name="experience"
                defaultValue={String(roleData.experience || 0)}
                className="w-full rounded-xl bg-white border border-primary/20 focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none h-11 px-4 text-sm text-foreground transition-all"
              />
            </div>
            <div>
              <label className="block text-foreground/80 text-sm font-medium mb-1.5">Portfolio URL</label>
              <input
                type="url"
                name="portfolio_url"
                defaultValue={(roleData.portfolio_url as string) || ""}
                className="w-full rounded-xl bg-white border border-primary/20 focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none h-11 px-4 text-sm text-foreground transition-all"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-foreground/80 text-sm font-medium mb-1.5">LinkedIn URL</label>
              <input
                type="url"
                name="linkedin_url"
                defaultValue={(roleData.linkedin_url as string) || ""}
                className="w-full rounded-xl bg-white border border-primary/20 focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none h-11 px-4 text-sm text-foreground transition-all"
              />
            </div>
            <div className="sm:col-span-2 pt-2">
              <button
                type="submit"
                disabled={saving}
                className="bg-primary text-white rounded-xl px-6 py-2.5 text-sm font-medium hover:bg-primary/90 transition-colors disabled:opacity-50"
              >
                {saving ? "Saving..." : "Save Details"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Recruiter Details */}
      {role === "recruiter" && roleData && (
        <div className="bg-white border border-primary/10 rounded-2xl p-6 shadow-sm">
          <h2 className="text-base font-semibold text-foreground mb-5 flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center">
              <svg className="w-4 h-4 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
            </span>
            Company Details
          </h2>
          <form onSubmit={handleRoleDataSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-foreground/80 text-sm font-medium mb-1.5">Company Name</label>
              <input
                type="text"
                name="company_name"
                defaultValue={(roleData.company_name as string) || ""}
                className="w-full rounded-xl bg-white border border-primary/20 focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none h-11 px-4 text-sm text-foreground transition-all"
              />
            </div>
            <div>
              <label className="block text-foreground/80 text-sm font-medium mb-1.5">Company Website</label>
              <input
                type="url"
                name="company_website"
                defaultValue={(roleData.company_website as string) || ""}
                className="w-full rounded-xl bg-white border border-primary/20 focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none h-11 px-4 text-sm text-foreground transition-all"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-foreground/80 text-sm font-medium mb-1.5">Company Description</label>
              <textarea
                name="company_description"
                defaultValue={(roleData.company_description as string) || ""}
                rows={4}
                className="w-full rounded-xl bg-white border border-primary/20 focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none px-4 py-3 text-sm resize-none text-foreground transition-all"
              />
            </div>
            <div className="sm:col-span-2 pt-2">
              <button
                type="submit"
                disabled={saving}
                className="bg-primary text-white rounded-xl px-6 py-2.5 text-sm font-medium hover:bg-primary/90 transition-colors disabled:opacity-50"
              >
                {saving ? "Saving..." : "Save Details"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
