"use client";

import { adminCreateRecruiter } from "@/lib/actions/auth";
import { useState, useTransition } from "react";
import toast from "react-hot-toast";

export default function AddRecruiterForm({
  onSuccess,
}: {
  onSuccess?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    startTransition(async () => {
      const result = await adminCreateRecruiter(formData);
      if ("error" in result) {
        toast.error(result.error || "Failed to create recruiter");
      } else {
        toast.success("Recruiter account created successfully!");
        form.reset();
        setOpen(false);
        onSuccess?.();
      }
    });
  };

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-1.5 bg-primary text-white rounded-xl px-5 py-2.5 text-sm font-medium hover:bg-primary/90 transition-colors shadow-sm"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
        Add Recruiter
      </button>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-primary/10 p-6 mb-6 shadow-sm">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-base font-semibold text-foreground flex items-center gap-2">
          <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
            <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" /></svg>
          </span>
          Add New Recruiter
        </h2>
        <button
          onClick={() => setOpen(false)}
          className="text-foreground/40 hover:text-foreground/70 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
      </div>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          required
          minLength={2}
          className="border border-primary/20 rounded-xl px-4 py-2.5 text-sm text-foreground bg-white focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all"
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          required
          className="border border-primary/20 rounded-xl px-4 py-2.5 text-sm text-foreground bg-white focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all"
        />
        <input
          type="password"
          name="password"
          placeholder="Password (min 8 chars)"
          required
          minLength={8}
          className="border border-primary/20 rounded-xl px-4 py-2.5 text-sm text-foreground bg-white focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all"
        />
        <input
          type="text"
          name="companyName"
          placeholder="Company Name"
          required
          minLength={2}
          className="border border-primary/20 rounded-xl px-4 py-2.5 text-sm text-foreground bg-white focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all"
        />
        <div className="sm:col-span-2 text-right">
          <button
            type="submit"
            disabled={isPending}
            className="bg-primary text-white rounded-xl px-6 py-2.5 text-sm font-medium hover:bg-primary/90 transition-colors disabled:opacity-50"
          >
            {isPending ? "Creating..." : "Create Recruiter"}
          </button>
        </div>
      </form>
    </div>
  );
}
