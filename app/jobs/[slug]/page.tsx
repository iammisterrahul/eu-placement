import { getJobBySlug } from "@/lib/actions/jobs";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import JobApplicationForm from "./_components/JobApplicationForm";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const job = await getJobBySlug(slug);

  if (!job) {
    return { title: "Job Not Found | EU Placement" };
  }

  return {
    title: `${job.title} | EU Placement`,
    description: `${job.title} in ${job.location}. ${job.job_type} position. Apply now on EU Placement.`,
    openGraph: {
      title: `${job.title} - EU Placement`,
      description: `${job.title} - ${job.job_type} in ${job.location}`,
    },
  };
}

export default async function JobDetailPage({ params }: Props) {
  const { slug } = await params;
  const job = await getJobBySlug(slug);

  if (!job) notFound();

  const jobPostingJsonLd = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: job.description,
    datePosted: job.created_at,
    employmentType: job.job_type?.toUpperCase().replace("-", "_"),
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: job.registration_city || job.location,
        addressCountry: "EU",
      },
    },
    hiringOrganization: {
      "@type": "Organization",
      name: "EU Placement",
      sameAs: "https://euplacement.com",
    },
    ...(job.salary_min && job.salary_max
      ? {
          baseSalary: {
            "@type": "MonetaryAmount",
            currency: "EUR",
            value: {
              "@type": "QuantitativeValue",
              minValue: job.salary_min,
              maxValue: job.salary_max,
              unitText: "YEAR",
            },
          },
        }
      : {}),
  };

  return (
    <div className="min-h-screen bg-secondary">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jobPostingJsonLd) }}
      />
      <div className="w-full md:max-w-220 lg:max-w-240 xl:max-w-250 2xl:max-w-294.75 mx-auto px-4 lg:px-0 py-17 lg:py-25 2xl:py-30">
        <Link
          href="/jobs"
          className="text-primary text-sm font-medium hover:underline mb-6 inline-block"
        >
          ← Back to all jobs
        </Link>

        <div className="bg-white border rounded-[26px] border-primary p-6 lg:p-8">
          {/* Company Info */}
          {job.recruiter && (
            <div className="flex items-center gap-3 mb-4">
              {job.recruiter.company_logo_url ? (
                <Image
                  src={job.recruiter.company_logo_url}
                  alt={job.recruiter.company_name || "Company"}
                  width={48}
                  height={48}
                  className="w-12 h-12 rounded-lg object-cover border border-primary/20"
                />
              ) : (
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-semibold text-sm">
                  {(job.recruiter.company_name || "C")[0].toUpperCase()}
                </div>
              )}
              <div>
                <p className="text-foreground font-medium text-base">
                  {job.recruiter.company_name}
                </p>
                {job.recruiter.company_website && (
                  <a
                    href={job.recruiter.company_website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary text-sm hover:underline"
                  >
                    {job.recruiter.company_website}
                  </a>
                )}
              </div>
            </div>
          )}

          <h1 className="text-foreground text-[24px] lg:text-[28px] 2xl:text-[32px] font-semibold leading-tight">
            {job.title}
          </h1>

          <div className="mt-4 flex flex-wrap gap-2">
            <span className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full">
              {job.job_type}
            </span>
            <span className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full">
              {job.location}
            </span>
            {job.salary_min && job.salary_max && (
              <span className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full">
                €{job.salary_min.toLocaleString()} - €
                {job.salary_max.toLocaleString()}
              </span>
            )}
          </div>

          {/* Job details */}
          <div className="mt-6 py-5">
            <ul className="md:border-b md:border-b-[#C3CFE2] md:pb-3 2xl:pb-4 md:mb-3 2xl:mb-4 md:[&>li]:inline-block [&>li]:text-foreground [&>li]:mb-2.5 md:[&>li]:mb-0 text-[14px] md:text-base leading-none md:leading-none font-normal">
              {job.candidates && (
                <li className="md:border-r md:border-r-[#C3CFE2] md:pr-6.5 2xl:pr-7.5 md:mr-6.5 2xl:mr-7.5">
                  <span className="font-semibold">Candidates: </span>
                  {job.candidates}
                </li>
              )}
              {job.employment_contract && (
                <li>
                  <span className="font-semibold">Employment contract: </span>
                  {job.employment_contract}
                </li>
              )}
            </ul>
            <ul className="md:[&>li]:inline-block md:[&>li]:text-foreground text-[14px] md:text-base leading-normal md:leading-none font-normal [&>li]:mb-2.5 md:[&>li]:mb-0">
              {job.work_location && (
                <li className="md:border-r md:border-r-[#C3CFE2] md:pr-6.5 2xl:pr-7.5 md:mr-6.5 2xl:mr-7.5">
                  <span className="font-semibold">Work Location: </span>
                  {job.work_location}
                </li>
              )}
              {job.registration_city && (
                <li>
                  <span className="font-semibold">Registration city: </span>
                  {job.registration_city}
                </li>
              )}
            </ul>
          </div>

          {/* Skills */}
          {job.skills_required && job.skills_required.length > 0 && (
            <div className="mt-4">
              <h3 className="text-foreground font-semibold text-base mb-2">
                Skills Required
              </h3>
              <div className="flex flex-wrap gap-2">
                {job.skills_required.map((skill: string, i: number) => (
                  <span
                    key={i}
                    className="text-xs bg-secondary text-foreground px-3 py-1.5 rounded-full border border-primary/20"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Description */}
          <div className="mt-6 border-t border-primary/20 pt-6">
            <h3 className="text-foreground font-semibold text-lg mb-3">
              Job Description
            </h3>
            <div
              className="prose prose-sm max-w-none text-foreground [&>h2]:text-lg [&>h2]:font-semibold [&>h3]:text-base [&>h3]:font-semibold [&>ul]:list-disc [&>ul]:pl-5 [&>ol]:list-decimal [&>ol]:pl-5"
              dangerouslySetInnerHTML={{ __html: job.description }}
            />
          </div>

          {/* Apply section */}
          <div className="mt-8 border-t border-primary/20 pt-6">
            <JobApplicationForm jobId={job.id} />
          </div>
        </div>
      </div>
    </div>
  );
}
