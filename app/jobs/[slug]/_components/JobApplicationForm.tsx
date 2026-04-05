"use client";

import { applyToJob } from "@/lib/actions/applications";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { useState, useTransition } from "react";
import toast from "react-hot-toast";

export default function JobApplicationForm({ jobId }: { jobId: string }) {
  const { data: session, status: sessionStatus } = useSession();
  const [isPending, startTransition] = useTransition();
  const [state, setState] = useState<{ error?: string; success?: boolean }>({});

  if (sessionStatus === "loading") {
    return <p className="text-foreground/50 text-sm text-center">Loading...</p>;
  }

  if (!session?.user) {
    return (
      <div className="text-center">
        <p className="text-foreground/70 text-sm mb-3">
          Sign in to apply for this job
        </p>
        <Link
          href={`/auth/signin?callbackUrl=/jobs`}
          className="bg-primary text-secondary rounded-[100px] px-6 py-2.5 text-base font-medium inline-block"
        >
          Sign In to Apply
        </Link>
      </div>
    );
  }

  if (session.user.role !== "job_seeker") {
    return (
      <p className="text-foreground/60 text-sm text-center">
        Only job seekers can apply to positions.
      </p>
    );
  }

  if (state.success) {
    return (
      <p className="text-green-600 font-medium text-center">
        Application submitted successfully!
      </p>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        formData.set("job_id", jobId);
        startTransition(async () => {
          const result = await applyToJob(formData);
          setState(result);
          if (result.success) {
            toast.success("Application submitted successfully!");
          }
          if (result.error) {
            toast.error(result.error);
          }
        });
      }}
      className="space-y-4"
    >
      <h3 className="text-foreground font-semibold text-lg">Apply Now</h3>
      <p className="text-foreground/60 text-xs">
        Make sure you&apos;ve uploaded your resume in your{" "}
        <Link href="/dashboard/profile" className="text-primary hover:underline">
          profile
        </Link>{" "}
        before applying.
      </p>
      <div>
        <label className="block text-foreground text-sm font-medium mb-1">
          Cover Letter (optional)
        </label>
        <textarea
          name="cover_letter"
          placeholder="Tell us why you're a great fit..."
          className="w-full rounded-[16px] bg-white border border-primary outline-primary px-4 py-3.5 text-base font-normal h-25 resize-none text-foreground"
        />
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="bg-primary text-secondary rounded-[100px] px-6 py-2.5 text-base font-medium hover:shadow-[-2px_-2px_16px_0_rgba(57,82,255,0.60),2px_2px_16px_0_rgba(0,0,0,0.50)] transition-shadow disabled:opacity-50"
      >
        {isPending ? "Applying..." : "Submit Application"}
      </button>
    </form>
  );
}
