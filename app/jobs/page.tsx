import { getApprovedJobs } from "@/lib/actions/jobs";
import type { Metadata } from "next";
import Link from "next/link";
import JobsList from "./_components/JobsList";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Job Openings in Europe | EU Placement",
  description:
    "Browse verified and legal job opportunities across multiple industries in Europe. Find your next career opportunity today.",
};

export default async function JobsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; sort?: string; q?: string }>;
}) {
  const params = await searchParams;
  const page = Number(params.page) || 1;
  const result = await getApprovedJobs(page, 10);

  if ("error" in result) {
    return (
      <div className="min-h-screen bg-secondary flex items-center justify-center">
        <p className="text-foreground">Failed to load jobs. Please try again.</p>
      </div>
    );
  }

  const { jobs, totalPages } = result;

  // Client-side filtering & sorting handled via searchParams
  const query = (params.q || "").toLowerCase();
  const sort = params.sort || "newest";

  let filtered = jobs;
  if (query) {
    filtered = filtered.filter(
      (job) =>
        job.title.toLowerCase().includes(query) ||
        (job.location && job.location.toLowerCase().includes(query)) ||
        (job.work_location && job.work_location.toLowerCase().includes(query)) ||
        (job.registration_city && job.registration_city.toLowerCase().includes(query))
    );
  }

  if (sort === "oldest") {
    filtered = [...filtered].sort(
      (a, b) =>
        new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
    );
  } else {
    filtered = [...filtered].sort(
      (a, b) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );
  }

  return (
    <div className="min-h-screen bg-secondary">
      <div className="w-full md:max-w-220 lg:max-w-240 xl:max-w-250 2xl:max-w-294.75 mx-auto px-4 lg:px-0 py-17 lg:py-25 2xl:py-30">
        <div className="text-center mb-8">
          <h4 className="text-[14px] lg:text-base leading-2 inline-block text-foreground rounded-[100px] border border-primary px-4 py-2.5">
            Job Openings
          </h4>
          <h1 className="text-[22px] lg:text-[28px] 2xl:text-[32px] font-semibold leading-none py-1.5 text-foreground">
            Current Job Openings in Europe
          </h1>
          <p className="text-foreground text-[16px] 2xl:text-[18px] font-normal leading-normal">
            Explore verified and legal job opportunities across multiple
            industries in Europe.
          </p>
        </div>

        {/* Search & Sort Controls */}
        <form className="flex flex-col sm:flex-row gap-3 mb-6">
          <input
            type="text"
            name="q"
            defaultValue={params.q || ""}
            placeholder="Search by title, location..."
            className="flex-1 border border-primary/30 rounded-full px-5 py-2.5 text-sm text-foreground bg-white focus:outline-none focus:border-primary"
          />
          <select
            name="sort"
            defaultValue={sort}
            className="border border-primary/30 rounded-full px-5 py-2.5 text-sm text-foreground bg-white focus:outline-none focus:border-primary"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
          </select>
          <button
            type="submit"
            className="bg-primary text-secondary rounded-full px-6 py-2.5 text-sm font-medium"
          >
            Search
          </button>
        </form>

        {filtered.length === 0 ? (
          <p className="text-foreground/60 text-center py-16">
            {query
              ? "No jobs match your search. Try different keywords."
              : "No jobs available at the moment. Check back soon!"}
          </p>
        ) : (
          <JobsList jobs={filtered} />
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-8">
            {page > 1 && (
              <Link
                href={`/jobs?page=${page - 1}`}
                className="bg-white border border-primary text-foreground rounded-full px-4 py-2 text-sm"
              >
                Previous
              </Link>
            )}
            <span className="text-foreground text-sm">
              Page {page} of {totalPages}
            </span>
            {page < totalPages && (
              <Link
                href={`/jobs?page=${page + 1}`}
                className="bg-white border border-primary text-foreground rounded-full px-4 py-2 text-sm"
              >
                Next
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
