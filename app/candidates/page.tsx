import { getApprovedResumes } from "@/lib/actions/submissions";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Available Candidates | EU Placement",
  description:
    "Browse candidates who have submitted their resumes for job opportunities across Europe.",
};

export default async function CandidatesPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const params = await searchParams;
  const page = Number(params.page) || 1;
  const result = await getApprovedResumes(page, 12);

  if ("error" in result) {
    return (
      <div className="min-h-screen bg-secondary flex items-center justify-center">
        <p className="text-foreground">
          Failed to load candidates. Please try again.
        </p>
      </div>
    );
  }

  const { candidates, totalPages } = result;

  return (
    <div className="min-h-screen bg-secondary">
      <div className="w-full md:max-w-220 lg:max-w-240 xl:max-w-250 2xl:max-w-294.75 mx-auto px-4 lg:px-0 py-17 lg:py-25 2xl:py-30">
        <div className="text-center mb-8">
          <h4 className="text-[14px] lg:text-base leading-2 inline-block text-foreground rounded-[100px] border border-primary px-4 py-2.5">
            Candidates
          </h4>
          <h1 className="text-[22px] lg:text-[28px] 2xl:text-[32px] font-semibold leading-none py-1.5 text-foreground">
            Available Candidates for Europe
          </h1>
          <p className="text-foreground text-[16px] 2xl:text-[18px] font-normal leading-normal">
            Browse verified candidates who are seeking job opportunities in
            Europe.
          </p>
        </div>

        {candidates.length === 0 ? (
          <p className="text-foreground/60 text-center py-16">
            No candidates available at the moment. Check back soon!
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6.5 2xl:gap-7.5">
            {candidates.map((candidate) => (
              <div
                key={candidate.id}
                className="bg-white border rounded-[26px] border-primary p-4 lg:p-5"
              >
                <h4 className="text-foreground text-[18px] lg:text-[20px] font-semibold leading-none">
                  {candidate.name}
                </h4>
                {candidate.designation && (
                  <p className="text-primary text-sm mt-1.5 font-medium">
                    {candidate.designation}
                  </p>
                )}
                <div className="mt-3 space-y-1">
                  <p className="text-foreground/60 text-sm">{candidate.email}</p>
                  {candidate.phone && (
                    <p className="text-foreground/60 text-sm">
                      {candidate.phone}
                    </p>
                  )}
                </div>
                {candidate.resume_url && (
                  <div className="mt-3">
                    <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-medium">
                      Resume Available
                    </span>
                  </div>
                )}
                <p className="text-foreground/40 text-xs mt-3">
                  {new Date(candidate.created_at).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <div className="flex justify-center gap-2 mt-8">
            {page > 1 && (
              <Link
                href={`/candidates?page=${page - 1}`}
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
                href={`/candidates?page=${page + 1}`}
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
