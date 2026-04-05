import { getApprovedRequirements } from "@/lib/actions/submissions";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Job Postings | EU Placement",
  description:
    "Browse job postings and hiring requirements submitted by employers across Europe.",
};

export default async function PostingsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const params = await searchParams;
  const page = Number(params.page) || 1;
  const result = await getApprovedRequirements(page, 10);

  if ("error" in result) {
    return (
      <div className="min-h-screen bg-secondary flex items-center justify-center">
        <p className="text-foreground">
          Failed to load postings. Please try again.
        </p>
      </div>
    );
  }

  const { postings, totalPages } = result;

  return (
    <div className="min-h-screen bg-secondary">
      <div className="w-full md:max-w-220 lg:max-w-240 xl:max-w-250 2xl:max-w-294.75 mx-auto px-4 lg:px-0 py-17 lg:py-25 2xl:py-30">
        <div className="text-center mb-8">
          <h4 className="text-[14px] lg:text-base leading-2 inline-block text-foreground rounded-[100px] border border-primary px-4 py-2.5">
            Job Postings
          </h4>
          <h1 className="text-[22px] lg:text-[28px] 2xl:text-[32px] font-semibold leading-none py-1.5 text-foreground">
            Hiring Requirements from Employers
          </h1>
          <p className="text-foreground text-[16px] 2xl:text-[18px] font-normal leading-normal">
            Explore verified hiring needs submitted by employers looking to
            recruit in Europe.
          </p>
        </div>

        {postings.length === 0 ? (
          <p className="text-foreground/60 text-center py-16">
            No job postings available at the moment. Check back soon!
          </p>
        ) : (
          <div className="my-5 lg:my-6.5 2xl:my-7.5">
            {postings.map((posting) => (
              <div
                key={posting.id}
                className="block bg-white border rounded-[26px] border-primary p-4 lg:p-5 mb-5 lg:mb-6.5 2xl:mb-7.5"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-foreground text-[20px] lg:text-[22px] 2xl:text-[24px] font-semibold leading-none">
                      {posting.designation || "Job Requirement"}
                    </h4>
                    <p className="text-foreground/60 text-sm mt-2">
                      Posted by: {posting.name}
                    </p>
                  </div>
                  <span className="text-foreground/50 text-xs shrink-0">
                    {new Date(posting.created_at).toLocaleDateString()}
                  </span>
                </div>
                {posting.details && (
                  <div className="py-5 lg:py-6.5 2xl:py-7.5">
                    <p className="text-foreground text-[14px] md:text-base leading-normal whitespace-pre-wrap">
                      {posting.details}
                    </p>
                  </div>
                )}
                <div className="flex flex-wrap gap-2">
                  {posting.email && (
                    <span className="bg-secondary text-foreground/80 px-3 py-1.5 rounded-full text-sm">
                      {posting.email}
                    </span>
                  )}
                  {posting.phone && (
                    <span className="bg-secondary text-foreground/80 px-3 py-1.5 rounded-full text-sm">
                      {posting.phone}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <div className="flex justify-center gap-2 mt-8">
            {page > 1 && (
              <Link
                href={`/postings?page=${page - 1}`}
                className="bg-white border border-primary rounded-full px-5 py-2 text-foreground text-sm font-medium hover:bg-secondary transition-colors"
              >
                Previous
              </Link>
            )}
            <span className="flex items-center px-4 text-foreground/60 text-sm">
              Page {page} of {totalPages}
            </span>
            {page < totalPages && (
              <Link
                href={`/postings?page=${page + 1}`}
                className="bg-white border border-primary rounded-full px-5 py-2 text-foreground text-sm font-medium hover:bg-secondary transition-colors"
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
