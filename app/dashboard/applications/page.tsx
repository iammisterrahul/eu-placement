"use client";

import Pagination, { usePagination } from "@/app/_components/ui/Pagination";
import { getMyApplications } from "@/lib/actions/applications";
import { useEffect, useMemo, useState } from "react";

type ApplicationWithJob = {
  id: string;
  status: string;
  created_at: string;
  cover_letter: string | null;
  viewed_at: string | null;
  rejection_message: string | null;
  job: { title: string; location: string; job_type: string } | null;
};

export default function MyApplicationsPage() {
  const [applications, setApplications] = useState<ApplicationWithJob[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<"newest" | "oldest">("newest");
  const [page, setPage] = useState(1);

  useEffect(() => {
    getMyApplications().then((result) => {
      if ("applications" in result && result.applications)
        setApplications(result.applications as ApplicationWithJob[]);
      setLoading(false);
    });
  }, []);

  const filtered = useMemo(() => {
    let result = filter ? applications.filter((a) => a.status === filter) : applications;
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (a) =>
          (a.job?.title || "").toLowerCase().includes(q) ||
          (a.job?.location || "").toLowerCase().includes(q),
      );
    }
    result = [...result].sort((a, b) => {
      if (sort === "oldest") return new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });
    return result;
  }, [applications, filter, search, sort]);

  const { paged: pagedApps, totalPages, currentPage } = usePagination(filtered, page);

  if (loading)
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-8 h-8 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
      </div>
    );

  const statusIcon = (status: string) => {
    if (status === "applied")
      return <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
    if (status === "shortlisted")
      return <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
    return <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">My Applications</h1>
        <p className="text-foreground/50 text-sm mt-1">Track the status of your job applications</p>
      </div>

      {/* Search & Sort */}
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <div className="relative flex-1">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/30" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          <input
            type="text"
            placeholder="Search by job title or location..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-primary/15 bg-white text-sm text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary/30 transition-all"
          />
        </div>
        <select
          value={sort}
          onChange={(e) => { setSort(e.target.value as "newest" | "oldest"); setPage(1); }}
          className="px-4 py-2.5 rounded-xl border border-primary/15 bg-white text-sm text-foreground/70 focus:outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary/30 transition-all cursor-pointer"
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
        </select>
      </div>

      {/* Status Filter */}
      <div className="flex flex-wrap gap-2 mb-6">
        {["", "applied", "shortlisted", "rejected"].map((f) => (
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
            {f === "" && ` (${applications.length})`}
            {f && ` (${applications.filter((a) => a.status === f).length})`}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-20">
          <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <svg className="w-7 h-7 text-primary/50" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
          </div>
          <p className="text-foreground/50 text-sm">
            {filter
              ? `No ${filter} applications.`
              : "You haven\u0027t applied to any jobs yet."}
          </p>
        </div>
      ) : (
        <>
        <div className="space-y-3">
          {pagedApps.map((app) => (
            <div
              key={app.id}
              className="bg-white rounded-2xl border border-primary/10 p-5 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    app.status === "applied"
                      ? "bg-blue-50 text-blue-500"
                      : app.status === "shortlisted"
                      ? "bg-green-50 text-green-500"
                      : "bg-red-50 text-red-400"
                  }`}>
                    {statusIcon(app.status)}
                  </div>
                  <div>
                    <h3 className="text-foreground text-[15px] font-semibold leading-tight">
                      {app.job?.title || "Unknown Job"}
                    </h3>
                    <p className="text-foreground/50 text-sm mt-1">
                      {app.job?.location} &middot; {app.job?.job_type}
                    </p>
                  </div>
                </div>
                <span
                  className={`text-xs px-3 py-1 rounded-lg font-medium capitalize shrink-0 ${
                    app.status === "applied"
                      ? "bg-blue-50 text-blue-600"
                      : app.status === "shortlisted"
                      ? "bg-green-50 text-green-600"
                      : "bg-red-50 text-red-500"
                  }`}
                >
                  {app.status}
                </span>
              </div>
              <div className="mt-3 pt-3 border-t border-primary/5 flex flex-col gap-2">
                <div className="flex items-center flex-wrap gap-x-5 gap-y-1 text-xs text-foreground/40">
                  <span className="flex items-center gap-1.5">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                    Applied {new Date(app.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                  </span>
                  {app.viewed_at && (
                    <span className="flex items-center gap-1.5 text-primary/60">
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                      Viewed by recruiter {new Date(app.viewed_at).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                    </span>
                  )}
                </div>
                {app.status === "rejected" && app.rejection_message && (
                  <div className="flex items-start gap-2 bg-red-50 rounded-lg px-3 py-2 text-xs text-red-600">
                    <svg className="w-3.5 h-3.5 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    <span>{app.rejection_message}</span>
                  </div>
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
