"use client";

import Pagination, { usePagination } from "@/app/_components/ui/Pagination";
import { getJobApplications } from "@/lib/actions/applications";
import { getRecruiterJobs } from "@/lib/actions/jobs";
import type { Job } from "@/lib/types/database";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

type JobWithCount = Job & { application_count: number };

type Applicant = {
  id: string;
  status: string;
  created_at: string;
  resume_url: string;
  cover_letter: string | null;
  profile: { full_name: string; email: string } | null;
  job_seeker: {
    phone: string;
    skills: string[];
    experience: number;
    designation: string | null;
    linkedin_url: string | null;
    portfolio_url: string | null;
  } | null;
};

export default function RecruiterJobsPage() {
  const [jobs, setJobs] = useState<JobWithCount[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<"newest" | "oldest" | "title_asc">("newest");
  const [filter, setFilter] = useState("");
  const [page, setPage] = useState(1);
  const [modalJob, setModalJob] = useState<JobWithCount | null>(null);
  const [applicants, setApplicants] = useState<Applicant[]>([]);
  const [loadingApplicants, setLoadingApplicants] = useState(false);

  useEffect(() => {
    getRecruiterJobs().then((result) => {
      if ("jobs" in result && result.jobs)
        setJobs(result.jobs as JobWithCount[]);
      setLoading(false);
    });
  }, []);

  const filtered = useMemo(() => {
    let result = jobs;
    if (filter) result = result.filter((j) => j.status === filter);
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (j) => j.title.toLowerCase().includes(q) || j.location.toLowerCase().includes(q),
      );
    }
    result = [...result].sort((a, b) => {
      if (sort === "oldest") return new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
      if (sort === "title_asc") return a.title.localeCompare(b.title);
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });
    return result;
  }, [jobs, filter, search, sort]);

  const openApplicantModal = async (job: JobWithCount, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setModalJob(job);
    setLoadingApplicants(true);
    const result = await getJobApplications(job.id);
    if ("applications" in result && result.applications) {
      setApplicants(result.applications as Applicant[]);
    }
    setLoadingApplicants(false);
  };

  const { paged, totalPages, currentPage } = usePagination(filtered, page);

  if (loading)
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-8 h-8 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
      </div>
    );

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-foreground">My Job Listings</h1>
          <p className="text-foreground/50 text-sm mt-1">{filtered.length} of {jobs.length} job{jobs.length !== 1 ? "s" : ""}</p>
        </div>
        <Link
          href="/dashboard/jobs/create"
          className="inline-flex items-center gap-1.5 bg-primary text-white rounded-xl px-5 py-2.5 text-sm font-medium hover:bg-primary/90 transition-colors shadow-sm"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
          New Job
        </Link>
      </div>

      {/* Search & Sort */}
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <div className="relative flex-1">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/30" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          <input
            type="text"
            placeholder="Search by title or location..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-primary/15 bg-white text-sm text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary/30 transition-all"
          />
        </div>
        <select
          value={sort}
          onChange={(e) => { setSort(e.target.value as "newest" | "oldest" | "title_asc"); setPage(1); }}
          className="px-4 py-2.5 rounded-xl border border-primary/15 bg-white text-sm text-foreground/70 focus:outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary/30 transition-all cursor-pointer"
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="title_asc">Title A–Z</option>
        </select>
      </div>

      {/* Status Filter */}
      <div className="flex flex-wrap gap-2 mb-6">
        {["", "pending", "approved", "rejected"].map((f) => (
          <button
            key={f}
            onClick={() => { setFilter(f); setPage(1); }}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              filter === f
                ? "bg-primary text-white shadow-sm"
                : "bg-white text-foreground/70 border border-primary/15 hover:border-primary/30 hover:bg-primary/5"
            }`}
          >
            {f ? f.charAt(0).toUpperCase() + f.slice(1) : "All"}
          </button>
        ))}
      </div>

      {jobs.length === 0 ? (
        <div className="text-center py-20">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-primary/40" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
          </div>
          <p className="text-foreground/50 mb-4">
            You haven&apos;t posted any jobs yet.
          </p>
          <Link
            href="/dashboard/jobs/create"
            className="inline-flex items-center gap-1.5 bg-primary text-white rounded-xl px-6 py-2.5 text-sm font-medium hover:bg-primary/90 transition-colors"
          >
            Post Your First Job
          </Link>
        </div>
      ) : (
        <>
        <div className="space-y-3">
          {paged.map((job) => (
            <Link
              key={job.id}
              href={`/dashboard/jobs/${job.id}`}
              className="block bg-white rounded-2xl border border-primary/10 p-5 shadow-sm hover:shadow-md hover:border-primary/20 transition-all group"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                    <svg className="w-5 h-5 text-primary group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  </div>
                  <div>
                    <h3 className="text-foreground text-[15px] font-semibold leading-tight group-hover:text-primary transition-colors">
                      {job.title}
                    </h3>
                    <p className="text-foreground/50 text-sm mt-1">
                      {job.location} &middot; {job.job_type}
                    </p>
                  </div>
                </div>
                <StatusBadge status={job.status} />
              </div>
              <div className="mt-3 pt-3 border-t border-primary/5 flex items-center gap-5 text-xs text-foreground/40">
                <span className="flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                  {new Date(job.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                </span>
                {job.candidates && (
                  <span className="flex items-center gap-1.5">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                    {job.candidates} candidates
                  </span>
                )}
                <button
                  type="button"
                  onClick={(e) => openApplicantModal(job, e)}
                  className="flex items-center gap-1.5 font-medium text-primary/70 hover:text-primary transition-colors cursor-pointer"
                >
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                  {job.application_count} applicant{job.application_count !== 1 ? "s" : ""}
                </button>
              </div>
            </Link>
          ))}
        </div>
          <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setPage} />
        </>
      )}

      {/* Applicant Detail Modal */}
      {modalJob && (
        <ApplicantModal
          job={modalJob}
          applicants={applicants}
          loading={loadingApplicants}
          onClose={() => { setModalJob(null); setApplicants([]); }}
        />
      )}
    </div>
  );
}

function ApplicantModal({
  job,
  applicants,
  loading,
  onClose,
}: {
  job: JobWithCount;
  applicants: Applicant[];
  loading: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="bg-white rounded-2xl border border-primary/10 w-full max-w-2xl max-h-[80vh] overflow-hidden shadow-xl flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 border-b border-primary/10 flex items-center justify-between shrink-0">
          <div>
            <h2 className="text-lg font-semibold text-foreground">Applicants</h2>
            <p className="text-foreground/50 text-sm">{job.title}</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-foreground/40 hover:text-foreground hover:bg-primary/5 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto flex-1 p-6">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="w-7 h-7 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
            </div>
          ) : applicants.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-foreground/50 text-sm">No applicants yet.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {applicants.map((app) => (
                <div key={app.id} className="rounded-xl border border-primary/10 p-4 hover:border-primary/20 transition-colors">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 text-primary font-semibold text-sm">
                        {(app.profile?.full_name || "?").charAt(0).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-sm font-semibold text-foreground">{app.profile?.full_name || "Unknown"}</h3>
                        {app.job_seeker?.designation && (
                          <p className="text-foreground/50 text-xs mt-0.5">{app.job_seeker.designation}</p>
                        )}
                      </div>
                    </div>
                    <span className={`text-[11px] px-2.5 py-0.5 rounded-md font-medium capitalize shrink-0 ${
                      app.status === "shortlisted" ? "bg-green-50 text-green-600"
                        : app.status === "rejected" ? "bg-red-50 text-red-500"
                        : "bg-blue-50 text-blue-600"
                    }`}>
                      {app.status}
                    </span>
                  </div>

                  <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    <div className="flex items-center gap-1.5 text-foreground/60">
                      <svg className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                      <span className="truncate">{app.profile?.email || "—"}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-foreground/60">
                      <svg className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                      <span>{app.job_seeker?.phone || "—"}</span>
                    </div>
                    {app.job_seeker?.experience != null && (
                      <div className="flex items-center gap-1.5 text-foreground/60">
                        <svg className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                        <span>{app.job_seeker.experience} yr{app.job_seeker.experience !== 1 ? "s" : ""} exp</span>
                      </div>
                    )}
                    {app.resume_url && (
                      <div className="flex items-center gap-1.5">
                        <svg className="w-3.5 h-3.5 shrink-0 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" /></svg>
                        <a href={app.resume_url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">View Resume</a>
                      </div>
                    )}
                  </div>

                  {app.job_seeker?.skills && app.job_seeker.skills.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap gap-1">
                      {app.job_seeker.skills.slice(0, 6).map((skill) => (
                        <span key={skill} className="text-[11px] bg-primary/5 text-primary/70 px-2 py-0.5 rounded-md">{skill}</span>
                      ))}
                      {app.job_seeker.skills.length > 6 && (
                        <span className="text-[11px] text-foreground/40">+{app.job_seeker.skills.length - 6} more</span>
                      )}
                    </div>
                  )}

                  <div className="mt-2 flex items-center gap-3 text-[11px] text-foreground/40">
                    <span>Applied {new Date(app.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
                    {app.job_seeker?.linkedin_url && (
                      <a href={app.job_seeker.linkedin_url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">LinkedIn</a>
                    )}
                    {app.job_seeker?.portfolio_url && (
                      <a href={app.job_seeker.portfolio_url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Portfolio</a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    pending: "bg-amber-50 text-amber-600",
    approved: "bg-green-50 text-green-600",
    rejected: "bg-red-50 text-red-500",
  };

  return (
    <span
      className={`text-xs px-3 py-1 rounded-lg font-medium capitalize shrink-0 ${
        colors[status] || "bg-gray-50 text-gray-500"
      }`}
    >
      {status}
    </span>
  );
}
