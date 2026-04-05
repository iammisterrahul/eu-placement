"use client";

import Pagination, { usePagination } from "@/app/_components/ui/Pagination";
import {
  getAllResumeSubmissions,
  updateResumeStatus,
} from "@/lib/actions/submissions";
import { useEffect, useMemo, useState, useTransition } from "react";

type Resume = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  designation: string | null;
  resume_url: string | null;
  status: string;
  created_at: string;
};

export default function AdminResumesPage() {
  const [submissions, setSubmissions] = useState<Resume[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>("");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<"newest" | "oldest" | "name_asc">("newest");
  const [page, setPage] = useState(1);
  const [isPending, startTransition] = useTransition();

  const fetchSubmissions = () => {
    setLoading(true);
    getAllResumeSubmissions(filter || undefined).then((result) => {
      if ("submissions" in result && result.submissions)
        setSubmissions(result.submissions);
      setLoading(false);
    });
  };

  useEffect(() => {
    setPage(1);
    fetchSubmissions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter]);

  const handleStatusUpdate = (
    id: string,
    status: "approved" | "rejected",
  ) => {
    startTransition(async () => {
      await updateResumeStatus(id, status);
      fetchSubmissions();
    });
  };

  const filtered = useMemo(() => {
    let result = submissions;
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (r) =>
          r.name.toLowerCase().includes(q) ||
          r.email.toLowerCase().includes(q) ||
          (r.designation || "").toLowerCase().includes(q),
      );
    }
    result = [...result].sort((a, b) => {
      if (sort === "oldest") return new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
      if (sort === "name_asc") return a.name.localeCompare(b.name);
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });
    return result;
  }, [submissions, search, sort]);

  const { paged, totalPages, currentPage } = usePagination(filtered, page);

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">Manage Applications</h1>
        <p className="text-foreground/50 text-sm mt-1">{filtered.length} of {submissions.length} submission{submissions.length !== 1 ? "s" : ""}</p>
      </div>

      {/* Search & Sort */}
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <div className="relative flex-1">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/30" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          <input
            type="text"
            placeholder="Search by name, email or designation..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-primary/15 bg-white text-sm text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary/30 transition-all"
          />
        </div>
        <select
          value={sort}
          onChange={(e) => { setSort(e.target.value as "newest" | "oldest" | "name_asc"); setPage(1); }}
          className="px-4 py-2.5 rounded-xl border border-primary/15 bg-white text-sm text-foreground/70 focus:outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary/30 transition-all cursor-pointer"
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="name_asc">Name A–Z</option>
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
      ) : submissions.length === 0 ? (
        <div className="text-center py-20">
          <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <svg className="w-7 h-7 text-primary/40" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
          </div>
          <p className="text-foreground/50 text-sm">No submissions found.</p>
        </div>
      ) : (
        <>
          <div className="space-y-3">
            {paged.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-primary/10 p-5 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3.5 flex-1 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                      <svg className="w-5 h-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-foreground text-[15px] font-semibold leading-tight">
                        {item.name}
                      </h3>
                      <p className="text-foreground/50 text-sm mt-1">
                        {item.email}
                        {item.phone && ` · ${item.phone}`}
                        {item.designation && ` · ${item.designation}`}
                      </p>
                      {item.resume_url && (
                        <p className="text-primary text-sm mt-1.5 flex items-center gap-1">
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" /></svg>
                          Resume attached
                        </p>
                      )}
                      <p className="text-foreground/40 text-xs mt-1.5">
                        Submitted {new Date(item.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                      </p>
                    </div>
                  </div>
                  <StatusBadge status={item.status} />
                </div>

                {item.status === "pending" && (
                  <div className="mt-4 pt-3 border-t border-primary/5 flex gap-2">
                    <button
                      onClick={() => handleStatusUpdate(item.id, "approved")}
                      disabled={isPending}
                      className="bg-green-600 text-white rounded-xl px-4 py-2 text-sm font-medium hover:bg-green-700 transition-colors disabled:opacity-50"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => handleStatusUpdate(item.id, "rejected")}
                      disabled={isPending}
                      className="bg-red-600 text-white rounded-xl px-4 py-2 text-sm font-medium hover:bg-red-700 transition-colors disabled:opacity-50"
                    >
                      Reject
                    </button>
                  </div>
                )}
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
