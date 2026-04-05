"use client";

import { signUpAction } from "@/lib/actions/auth";
import { useFormAction } from "@/lib/hooks/useFormAction";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SignUpPage() {
  const router = useRouter();
  const [role, setRole] = useState<"job_seeker" | "recruiter">("job_seeker");
  const [googleLoading, setGoogleLoading] = useState(false);

  const { isPending, handleSubmit } = useFormAction(async (formData) => {
    formData.set("role", role);
    const result = await signUpAction(formData);
    if (result.success && result.redirect) {
      router.push(result.redirect);
    }
    return result;
  });

  return (
    <div className="min-h-screen bg-secondary flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md bg-white rounded-[26px] border border-primary p-8">
        <div className="text-center mb-6">
          <h1 className="text-[28px] font-semibold text-foreground">
            Create Account
          </h1>
          <p className="text-foreground text-base font-normal mt-1">
            Join EU Placement today
          </p>
        </div>

        {/* Role selector */}
        <div className="flex gap-3 mb-6">
          <button
            type="button"
            onClick={() => setRole("job_seeker")}
            className={`flex-1 py-2.5 rounded-[100px] border text-sm font-medium transition-colors ${
              role === "job_seeker"
                ? "bg-primary text-secondary border-primary"
                : "bg-white text-foreground border-primary hover:bg-secondary"
            }`}
          >
            Job Seeker
          </button>
          <button
            type="button"
            onClick={() => setRole("recruiter")}
            className={`flex-1 py-2.5 rounded-[100px] border text-sm font-medium transition-colors ${
              role === "recruiter"
                ? "bg-primary text-secondary border-primary"
                : "bg-white text-foreground border-primary hover:bg-secondary"
            }`}
          >
            Recruiter
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="hidden" name="role" value={role} />
          <div>
            <input
              type="text"
              name="fullName"
              placeholder="Full name"
              required
              className="w-full rounded-[26px] bg-white border border-primary outline-primary h-12.5 px-4 text-base font-normal placeholder:text-foreground text-foreground"
            />
          </div>
          <div>
            <input
              type="email"
              name="email"
              placeholder="Email address"
              required
              className="w-full rounded-[26px] bg-white border border-primary outline-primary h-12.5 px-4 text-base font-normal placeholder:text-foreground text-foreground"
            />
          </div>
          <div>
            <input
              type="password"
              name="password"
              placeholder="Password (min 8 chars, upper + lower + number)"
              required
              minLength={8}
              className="w-full rounded-[26px] bg-white border border-primary outline-primary h-12.5 px-4 text-base font-normal placeholder:text-foreground text-foreground"
            />
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="w-full bg-primary text-secondary rounded-[100px] border border-border py-3 text-base font-medium hover:shadow-[-2px_-2px_16px_0_rgba(57,82,255,0.60),2px_2px_16px_0_rgba(0,0,0,0.50)] transition-shadow disabled:opacity-50"
          >
            {isPending ? "Creating account..." : "Sign Up"}
          </button>
        </form>

        <div className="my-6 flex items-center gap-3">
          <div className="flex-1 h-px bg-border" />
          <span className="text-foreground text-sm">or</span>
          <div className="flex-1 h-px bg-border" />
        </div>

        <button
          onClick={() => {
            setGoogleLoading(true);
            signIn("google", { callbackUrl: `/api/auth/google-role?role=${role}` });
          }}
          disabled={googleLoading}
          className="w-full bg-white border border-primary text-foreground rounded-[100px] py-3 text-base font-medium hover:bg-secondary transition-colors disabled:opacity-50"
        >
          {googleLoading ? "Redirecting..." : "Continue with Google"}
        </button>

        <p className="text-center text-foreground text-sm mt-6">
          Already have an account?{" "}
          <Link
            href="/auth/signin"
            className="text-primary font-medium hover:underline"
          >
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
