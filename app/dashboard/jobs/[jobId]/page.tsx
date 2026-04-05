"use client";

import {
    getJobApplications,
    markApplicationViewed,
    updateApplicationStatus,
} from "@/lib/actions/applications";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useState, useTransition } from "react";
import toast from "react-hot-toast";

type Applicant = {
  id: string;
  status: string;
  created_at: string;
  resume_url: string;
  cover_letter: string | null;
  viewed_at: string | null;
  rejection_message: string | null;
  profile: {
    full_name: string;
    email: string;
  } | null;
  job_seeker: {
    phone: string;
    skills: string[];
    experience: number;
    designation: string | null;
    linkedin_url: string | null;
    portfolio_url: string | null;
  } | null;
};

export default function JobApplicantsPage() {
  const { jobId } = useParams<{ jobId: string }>();
  const [applicants, setApplicants] = useState<Applicant[]>([]);
  const [loading, setLoading] = useState(true);
  const [isPending, startTransition] = useTransition();
  const [rejectModal, setRejectModal] = useState<string | null>(null);
  const [rejectMessage, setRejectMessage] = useState("");

  const fetchApplicants = useCallback(() => {
    getJobApplications(jobId).then((result) => {
      if ("applications" in result && result.applications)
        setApplicants(result.applications as Applicant[]);
      setLoading(false);
    });
  }, [jobId]);

  useEffect(() => {
    getJobApplications(jobId).then((result) => {
      if ("applications" in result && result.applications)
        setApplicants(result.applications as Applicant[]);
      setLoading(false);
    });
  }, [jobId]);

  // Mark application as viewed when recruiter sees it
  const handleMarkViewed = useCallback((applicationId: string, viewedAt: string | null) => {
    if (viewedAt) return; // already viewed
    markApplicationViewed(applicationId).catch(() => {});
  }, []);

  const handleStatus = (
    applicationId: string,
    status: "shortlisted" | "rejected",
    rejectionMsg?: string,
  ) => {
    startTransition(async () => {
      const result = await updateApplicationStatus(applicationId, status, rejectionMsg);
      if ("error" in result) {
        toast.error(result.error || "Failed to update");
      } else {
        toast.success(`Applicant ${status}`);
        fetchApplicants();
      }
    });
  };

  const openRejectModal = (applicationId: string) => {
    setRejectModal(applicationId);
    setRejectMessage("");
  };

  const confirmReject = () => {
    if (!rejectModal) return;
    handleStatus(rejectModal, "rejected", rejectMessage.trim() || undefined);
    setRejectModal(null);
    setRejectMessage("");
  };

  if (loading)
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-8 h-8 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
      </div>
    );

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <Link
          href="/dashboard/jobs"
          className="text-primary hover:underline text-sm flex items-center gap-1"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
          Back to Jobs
        </Link>
      </div>

      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">
          Applicants ({applicants.length})
        </h1>
        <p className="text-foreground/50 text-sm mt-1">Review and manage candidates for this position</p>
      </div>

      {applicants.length === 0 ? (
        <div className="text-center py-20">
          <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <svg className="w-7 h-7 text-primary/50" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
          </div>
          <p className="text-foreground/50 text-sm">No applicants yet for this job.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {applicants.map((app) => (
            <ApplicantCard
              key={app.id}
              app={app}
              isPending={isPending}
              onShortlist={() => handleStatus(app.id, "shortlisted")}
              onReject={() => openRejectModal(app.id)}
              onMarkViewed={() => handleMarkViewed(app.id, app.viewed_at)}
            />
          ))}
        </div>
      )}

      {/* Reject Modal */}
      {rejectModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4"
          onClick={(e) => { if (e.target === e.currentTarget) { setRejectModal(null); setRejectMessage(""); } }}
        >
          <div className="bg-white rounded-2xl border border-primary/10 w-full max-w-md p-6 shadow-xl">
            <h3 className="text-lg font-semibold text-foreground mb-1">Reject Applicant</h3>
            <p className="text-foreground/50 text-sm mb-4">
              Optionally add a message explaining the rejection reason.
            </p>
            <textarea
              value={rejectMessage}
              onChange={(e) => setRejectMessage(e.target.value)}
              placeholder="Rejection reason (optional)..."
              rows={3}
              className="w-full rounded-xl border border-primary/15 px-4 py-3 text-sm text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary/30 transition-all resize-none"
            />
            <div className="flex justify-end gap-3 mt-4">
              <button
                onClick={() => { setRejectModal(null); setRejectMessage(""); }}
                className="px-4 py-2 rounded-xl text-sm font-medium text-foreground/70 border border-primary/15 hover:bg-primary/5 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmReject}
                disabled={isPending}
                className="px-5 py-2 rounded-xl text-sm font-medium bg-red-600 text-white hover:bg-red-700 transition-colors disabled:opacity-50"
              >
                Reject
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ApplicantCard({
  app,
  isPending,
  onShortlist,
  onReject,
  onMarkViewed,
}: {
  app: Applicant;
  isPending: boolean;
  onShortlist: () => void;
  onReject: () => void;
  onMarkViewed: () => void;
}) {
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    if (expanded) onMarkViewed();
  }, [expanded, onMarkViewed]);

  return (
    <div className="bg-white rounded-2xl border border-primary/10 shadow-sm hover:shadow-md transition-shadow">
      {/* Collapsed header */}
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        className="w-full p-5 text-left cursor-pointer"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 text-primary font-semibold text-sm">
              {(app.profile?.full_name || "?").charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0">
              <h3 className="text-foreground text-[15px] font-semibold leading-tight">
                {app.profile?.full_name || "Unknown"}
              </h3>
              <p className="text-foreground/50 text-sm mt-0.5">
                {app.job_seeker?.designation || app.profile?.email}
              </p>
              <div className="flex items-center flex-wrap gap-x-4 gap-y-1 mt-1.5 text-xs text-foreground/40">
                <span>Applied {new Date(app.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
                {app.job_seeker?.experience != null && (
                  <span>{app.job_seeker.experience} yr{app.job_seeker.experience !== 1 ? "s" : ""} exp</span>
                )}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {app.viewed_at && (
              <span className="text-[11px] text-primary/50 flex items-center gap-1">
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                Viewed
              </span>
            )}
            <StatusBadge status={app.status} />
            <svg className={`w-4 h-4 text-foreground/30 transition-transform ${expanded ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
          </div>
        </div>
      </button>

      {/* Expanded details */}
      {expanded && (
        <div className="px-5 pb-5 border-t border-primary/5">
          <div className="pt-4 space-y-3">
            {/* Contact Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
              <div className="flex items-center gap-2 text-foreground/60">
                <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                {app.profile?.email}
              </div>
              {app.job_seeker?.phone && (
                <div className="flex items-center gap-2 text-foreground/60">
                  <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  {app.job_seeker.phone}
                </div>
              )}
            </div>

            {/* Skills */}
            {app.job_seeker?.skills && app.job_seeker.skills.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {app.job_seeker.skills.map((skill) => (
                  <span key={skill} className="text-xs bg-primary/5 text-primary/70 px-2.5 py-0.5 rounded-lg">{skill}</span>
                ))}
              </div>
            )}

            {/* Cover Letter */}
            {app.cover_letter && (
              <div>
                <p className="text-xs font-medium text-foreground/60 mb-1">Cover Letter</p>
                <p className="text-sm text-foreground/70 whitespace-pre-line bg-primary/3 rounded-xl p-3">
                  {app.cover_letter}
                </p>
              </div>
            )}

            {/* Rejection message if already rejected */}
            {app.status === "rejected" && app.rejection_message && (
              <div className="flex items-start gap-2 bg-red-50 rounded-xl px-3 py-2.5 text-sm text-red-600">
                <svg className="w-4 h-4 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                <span><strong>Rejection reason:</strong> {app.rejection_message}</span>
              </div>
            )}

            {/* Links */}
            <div className="flex flex-wrap gap-3 text-sm">
              {app.resume_url && (
                <a href={app.resume_url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" /></svg>
                  Resume
                </a>
              )}
              {app.job_seeker?.linkedin_url && (
                <a href={app.job_seeker.linkedin_url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">LinkedIn</a>
              )}
              {app.job_seeker?.portfolio_url && (
                <a href={app.job_seeker.portfolio_url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Portfolio</a>
              )}
            </div>

            {/* Action Buttons - available for all statuses */}
            <div className="flex items-center gap-2 pt-2">
              {app.status !== "shortlisted" && (
                <button
                  onClick={onShortlist}
                  disabled={isPending}
                  className="inline-flex items-center gap-1.5 bg-green-600 text-white rounded-xl px-4 py-2 text-sm font-medium hover:bg-green-700 transition-colors disabled:opacity-50"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4" /></svg>
                  Shortlist
                </button>
              )}
              {app.status !== "rejected" && (
                <button
                  onClick={onReject}
                  disabled={isPending}
                  className="inline-flex items-center gap-1.5 bg-red-600 text-white rounded-xl px-4 py-2 text-sm font-medium hover:bg-red-700 transition-colors disabled:opacity-50"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                  Reject
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    applied: "bg-blue-50 text-blue-600",
    shortlisted: "bg-green-50 text-green-600",
    rejected: "bg-red-50 text-red-500",
  };

  return (
    <span
      className={`text-xs px-3 py-1 rounded-lg font-medium capitalize shrink-0 ${
        styles[status] || "bg-gray-50 text-gray-500"
      }`}
    >
      {status}
    </span>
  );
}
