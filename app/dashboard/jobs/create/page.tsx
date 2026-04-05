"use client";

import { createJob } from "@/lib/actions/jobs";
import { useRouter } from "next/navigation";
import React, { useRef, useState, useTransition } from "react";
import toast from "react-hot-toast";
import TiptapEditor from "../../_components/TiptapEditor";

export default function CreateJobPage() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [description, setDescription] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    formData.set("description", description);

    startTransition(async () => {
      const result = await createJob(formData);
      if (result.error) {
        toast.error(result.error);
      } else {
        toast.success("Job posting created!");
        router.push("/dashboard/jobs");
      }
    });
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl lg:text-[28px] font-bold text-foreground">
          Create Job Posting
        </h1>
        <p className="text-foreground/60 text-sm mt-1">
          Fill in the details below. Your posting will be reviewed before going live.
        </p>
      </div>

      <form ref={formRef} onSubmit={handleSubmit}>
        {/* Basic Info */}
        <div className="bg-white rounded-2xl border border-primary/10 p-6 mb-6">
          <h2 className="text-base font-semibold text-foreground mb-5">Basic Information</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-4">
            <div className="sm:col-span-2">
              <Field label="Job Title" name="title" required />
            </div>
            <Field label="Location" name="location" required />
            <div>
              <label className="block text-foreground/80 text-sm font-medium mb-1.5">
                Job Type <span className="text-red-400">*</span>
              </label>
              <select
                name="job_type"
                required
                className="w-full rounded-xl bg-white border border-primary/20 focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none h-11 px-4 text-sm font-normal text-foreground transition-all"
              >
                <option value="full-time">Full-time</option>
                <option value="part-time">Part-time</option>
                <option value="contract">Contract</option>
                <option value="remote">Remote</option>
              </select>
            </div>
          </div>
        </div>

        {/* EU-specific fields */}
        <div className="bg-white rounded-2xl border border-primary/10 p-6 mb-6">
          <h2 className="text-base font-semibold text-foreground mb-5">Placement Details</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-4">
            <Field label="Number of Candidates" name="candidates" />
            <Field label="Employment Contract" name="employment_contract" />
            <Field label="Work Location" name="work_location" />
            <Field label="Registration City" name="registration_city" />
          </div>
        </div>

        {/* Compensation & Requirements */}
        <div className="bg-white rounded-2xl border border-primary/10 p-6 mb-6">
          <h2 className="text-base font-semibold text-foreground mb-5">Compensation & Requirements</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-4">
            <Field label="Salary Min (€)" name="salary_min" type="number" />
            <Field label="Salary Max (€)" name="salary_max" type="number" />
            <Field label="Experience Required (years)" name="experience_required" type="number" />
            <Field label="Skills Required (comma-separated)" name="skills_required" />
          </div>
        </div>

        {/* Description */}
        <div className="bg-white rounded-2xl border border-primary/10 p-6 mb-6">
          <h2 className="text-base font-semibold text-foreground mb-5">Job Description</h2>
          <TiptapEditor content="" onChange={setDescription} />
        </div>

        {/* Submit */}
        <div className="bg-white rounded-2xl border border-primary/10 p-6 flex items-center justify-between">
          <p className="text-foreground/50 text-sm">
            Your job posting will be reviewed by an admin before going live.
          </p>
          <button
            type="submit"
            disabled={isPending}
            className="bg-primary text-white rounded-xl px-6 py-2.5 text-sm font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50"
          >
            {isPending ? "Creating..." : "Create Job Posting"}
          </button>
        </div>
      </form>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-foreground/80 text-sm font-medium mb-1.5">
        {label}
        {required && <span className="text-red-400 ml-0.5">*</span>}
      </label>
      <input
        type={type}
        name={name}
        required={required}
        className="w-full rounded-xl bg-white border border-primary/20 focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none h-11 px-4 text-sm font-normal text-foreground transition-all"
      />
    </div>
  );
}
