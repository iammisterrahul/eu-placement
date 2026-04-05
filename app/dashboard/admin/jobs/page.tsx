"use client";

import Pagination, { usePagination } from "@/app/_components/ui/Pagination";
import { getAllJobs, updateJobStatus } from "@/lib/actions/jobs";
import { useEffect, useMemo, useState, useTransition } from "react";

type JobWithRecruiter = {
  id: string;
  title: string;
  location: string;
  job_type: string;
  status: string;
  created_at: string;
  recruiter?: { company_name?: string; profile?: { full_name?: string } };
};

type SortOption = "newest" | "oldest" | "title_asc" | "title_az";

export default function AdminJobsPage() {
  const [jobs, setJobs] = useState<JobWithRecruiter[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>("");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<SortOption>("newest");
  const [page, setPage] = useState(1);
  const [isPending, startTransition] = useTransition();

  const fetchJobs = () => {
    setLoading(true);
    getAllJobs(filter || undefined).then((result) => {
      if ("jobs" in result && result.jobs)
        setJobs(result.jobs as JobWithRecruiter[]);
      setLoading(false);
    });
  };

  useEffect(() => {
    setPage(1);
    fetchJobs();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter]);

  const handleStatusUpdate = (jobId: string, status: "approved" | "rejected") => {
    startTransition(async () => {
      await updateJobStatus(jobId, status);
      fetchJobs();
    });
  };

  const filtered = useMemo(() => {
    let result = jobs;
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (j) =>
          j.title.toLowerCase().includes(q) ||
          (j.recruiter?.company_name || "").toLowerCase().includes(q) ||
          j.location.toLowerCase().includes(q),
      );
    }
    result = [...result].sort((a, b) => {
      if (sort === "oldest") return new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
      if (sort === "title_asc") return a.title.localeCompare(b.title);
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });
    return result;
  }, [jobs, search, sort]);

  const { paged, totalPages, currentPage } = usePagination(filtered, page);

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">Manage Job Postings</h1>
        <p className="text-foreground/50 text-sm mt-1">{filtered.length} of {jobs.length} job{jobs.length !== 1 ? "s" : ""}</p>
      </div>

      {/* Search & Sort */}
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <div className="relative flex-1">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/30" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          <input
            type="text"
            placeholder="Search by title, company or location..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-primary/15 bg-white text-sm text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary/30 transition-all"
          />
        </div>
        <select
          value={sort}
          onChange={(e) => { setSort(e.target.value as SortOption); setPage(1); }}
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
            onClick={() => setFilter(f)}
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

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="w-8 h-8 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
        </div>
      ) : jobs.length === 0 ? (
        <div className="text-center py-20">
          <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <svg className="w-7 h-7 text-primary/40" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
          </div>
          <p className="text-foreground/50 text-sm">No jobs found.</p>
        </div>
      ) : (
        <>
          <div className="space-y-3">
            {paged.map((job) => (
              <div
                key={job.id}
                className="bg-white rounded-2xl border border-primary/10 p-5 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                    </div>
                    <div>
                      <h3 className="text-foreground text-[15px] font-semibold leading-tight">
                        {job.title}
                      </h3>
                      <p className="text-foreground/50 text-sm mt-1">
                        {job.location} &middot; {job.job_type} &middot;{" "}
                        {job.recruiter?.company_name || "Unknown company"}
                      </p>
                      <p className="text-foreground/40 text-xs mt-1">
                        Posted by: {job.recruiter?.profile?.full_name || "Unknown"}{" "}
                        &middot; {new Date(job.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                      </p>
                    </div>
                  </div>
                  <StatusBadge status={job.status} />
                </div>

                <div className="mt-4 pt-3 border-t border-primary/5 flex gap-2">
                  {job.status !== "approved" && (
                    <button
                      onClick={() => handleStatusUpdate(job.id, "approved")}
                      disabled={isPending}
                      className="bg-green-600 text-white rounded-xl px-4 py-2 text-sm font-medium hover:bg-green-700 transition-colors disabled:opacity-50"
                    >
                      Approve
                    </button>
                  )}
                  {job.status !== "rejected" && (
                    <button
                      onClick={() => handleStatusUpdate(job.id, "rejected")}
                      disabled={isPending}
                      className="bg-red-600 text-white rounded-xl px-4 py-2 text-sm font-medium hover:bg-red-700 transition-colors disabled:opacity-50"
                    >
                      Reject
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
          <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setPage} />
        </>
      )}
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
