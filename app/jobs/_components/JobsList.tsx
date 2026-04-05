"use client";

import { getJobBySlug } from "@/lib/actions/jobs";
import type { Job } from "@/lib/types/database";
import Image from "next/image";
import { useState, useTransition } from "react";
import toast from "react-hot-toast";
import JobDetailModal from "./JobDetailModal";

type JobWithRecruiter = Job & {
  recruiter: { company_name: string; company_logo_url: string | null };
};

type JobDetail = {
  id: string;
  title: string;
  slug: string;
  description: string;
  location: string;
  job_type: string;
  salary_min: number | null;
  salary_max: number | null;
  candidates: string | null;
  employment_contract: string | null;
  work_location: string | null;
  registration_city: string | null;
  skills_required: string[];
  created_at: string;
  recruiter?: {
    company_name: string;
    company_logo_url: string | null;
    company_website: string | null;
  };
};

export default function JobsList({ jobs }: { jobs: JobWithRecruiter[] }) {
  const [selectedJob, setSelectedJob] = useState<JobDetail | null>(null);
  const [isPending, startTransition] = useTransition();

  const openModal = (slug: string) => {
    startTransition(async () => {
      const job = await getJobBySlug(slug);
      if (job) {
        setSelectedJob(job as unknown as JobDetail);
      } else {
        toast.error("Failed to load job details");
      }
    });
  };

  return (
    <>
      <div className="my-5 lg:my-6.5 2xl:my-7.5">
        {jobs.map((job) => (
          <button
            key={job.id}
            type="button"
            onClick={() => openModal(job.slug)}
            disabled={isPending}
            className="block w-full text-left bg-white border rounded-[26px] border-primary p-4 lg:p-5 mb-5 lg:mb-6.5 2xl:mb-7.5 hover:shadow-md transition-shadow disabled:opacity-70"
          >
            {/* Company Info */}
            {job.recruiter && (
              <div className="flex items-center gap-2.5 mb-3">
                {job.recruiter.company_logo_url ? (
                  <Image
                    src={job.recruiter.company_logo_url}
                    alt={job.recruiter.company_name || "Company"}
                    width={32}
                    height={32}
                    className="w-8 h-8 rounded-md object-cover border border-primary/20"
                  />
                ) : (
                  <div className="w-8 h-8 rounded-md bg-primary/10 flex items-center justify-center text-primary font-semibold text-xs">
                    {(job.recruiter.company_name || "C")[0].toUpperCase()}
                  </div>
                )}
                <span className="text-foreground/70 text-sm font-medium">
                  {job.recruiter.company_name}
                </span>
              </div>
            )}

            <h4 className="text-foreground text-[20px] lg:text-[22px] 2xl:text-[24px] font-semibold leading-none">
              {job.title}
            </h4>
            <div className="py-5 lg:py-6.5 2xl:py-7.5">
              <ul className="md:border-b md:border-b-[#C3CFE2] md:pb-3 2xl:pb-4 md:mb-3 2xl:mb-4 md:[&>li]:inline-block [&>li]:text-foreground [&>li]:mb-2.5 md:[&>li]:mb-0 text-[14px] md:text-base leading-none md:leading-none font-normal">
                {job.candidates && (
                  <li className="md:border-r md:border-r-[#C3CFE2] md:pr-6.5 2xl:pr-7.5 md:mr-6.5 2xl:mr-7.5">
                    <span className="font-semibold">Candidates: </span>
                    {job.candidates}
                  </li>
                )}
                {job.employment_contract && (
                  <li>
                    <span className="font-semibold">
                      Employment contract:{" "}
                    </span>
                    {job.employment_contract}
                  </li>
                )}
              </ul>
              <ul className="md:border-b md:border-b-[#C3CFE2] md:pb-3 2xl:pb-4 md:[&>li]:inline-block md:[&>li]:text-foreground text-[14px] md:text-base leading-normal md:leading-none font-normal [&>li]:mb-2.5 md:[&>li]:mb-0">
                {job.work_location && (
                  <li className="md:border-r md:border-r-[#C3CFE2] md:pr-6.5 2xl:pr-7.5 md:mr-6.5 2xl:mr-7.5">
                    <span className="font-semibold">Work Location: </span>
                    {job.work_location}
                  </li>
                )}
                {job.registration_city && (
                  <li>
                    <span className="font-semibold">
                      Registration city:{" "}
                    </span>
                    {job.registration_city}
                  </li>
                )}
              </ul>
            </div>
            <span className="bg-primary px-2.5 xl:px-3 2xl:px-4 py-1.5 xl:py-2 rounded-[100px] border border-border text-secondary text-base 2xl:text-[18px] inline-block">
              {isPending ? "Loading..." : "Show Details"}
            </span>
          </button>
        ))}
      </div>

      {selectedJob && (
        <JobDetailModal
          job={selectedJob}
          onClose={() => setSelectedJob(null)}
        />
      )}
    </>
  );
}
