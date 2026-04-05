"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import JobApplicationForm from "../[slug]/_components/JobApplicationForm";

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

export default function JobDetailModal({
  job,
  onClose,
}: {
  job: JobDetail;
  onClose: () => void;
}) {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEsc);
    };
  }, [onClose]);

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 backdrop-blur-sm overflow-y-auto py-8 px-4"
      onClick={(e) => {
        if (e.target === overlayRef.current) onClose();
      }}
    >
      <div className="bg-white border border-primary rounded-[26px] w-full max-w-3xl p-6 lg:p-8 relative my-auto">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-foreground hover:bg-primary/10 transition-colors"
          aria-label="Close"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path
              d="M1 1L13 13M13 1L1 13"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>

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

        <h1 className="text-foreground text-[24px] lg:text-[28px] font-semibold leading-tight pr-8">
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
  );
}
