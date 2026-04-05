"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function ErrorContent() {
  const searchParams = useSearchParams();
  const error = searchParams.get("error");

  const errorMessages: Record<string, string> = {
    Configuration: "Server configuration error. Please contact support.",
    AccessDenied: "Your account has been suspended. Please contact support.",
    Verification: "Verification link expired or already used.",
    Default: "An authentication error occurred. Please try again.",
  };

  return (
    <div className="min-h-screen bg-secondary flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-[26px] border border-primary p-8 text-center">
        <h1 className="text-[28px] font-semibold text-foreground mb-4">
          Authentication Error
        </h1>
        <p className="text-foreground text-base mb-6">
          {errorMessages[error || "Default"] || errorMessages.Default}
        </p>
        <Link
          href="/auth/signin"
          className="inline-block bg-primary text-secondary rounded-[100px] border border-border px-6 py-3 text-base font-medium hover:shadow-[-2px_-2px_16px_0_rgba(57,82,255,0.60),2px_2px_16px_0_rgba(0,0,0,0.50)] transition-shadow"
        >
          Back to Sign In
        </Link>
      </div>
    </div>
  );
}

export default function AuthErrorPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-secondary flex items-center justify-center">
          <p className="text-foreground">Loading...</p>
        </div>
      }
    >
      <ErrorContent />
    </Suspense>
  );
}
