"use client";

import { signInAction } from "@/lib/actions/auth";
import { useFormAction } from "@/lib/hooks/useFormAction";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SignInPage() {
  const router = useRouter();
  const [googleLoading, setGoogleLoading] = useState(false);

  const { isPending, handleSubmit } = useFormAction(async (formData) => {
    const result = await signInAction(formData);
    if (result.success && result.redirect) {
      router.push(result.redirect);
    }
    return result;
  });

  return (
    <div className="min-h-screen bg-secondary flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-[26px] border border-primary p-8">
        <div className="text-center mb-6">
          <h1 className="text-[28px] font-semibold text-foreground">Sign In</h1>
          <p className="text-foreground text-base font-normal mt-1">
            Welcome back to EU Placement
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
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
              placeholder="Password"
              required
              className="w-full rounded-[26px] bg-white border border-primary outline-primary h-12.5 px-4 text-base font-normal placeholder:text-foreground text-foreground"
            />
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="w-full bg-primary text-secondary rounded-[100px] border border-border py-3 text-base font-medium hover:shadow-[-2px_-2px_16px_0_rgba(57,82,255,0.60),2px_2px_16px_0_rgba(0,0,0,0.50)] transition-shadow disabled:opacity-50"
          >
            {isPending ? "Signing in..." : "Sign In"}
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
            signIn("google", { callbackUrl: "/dashboard" });
          }}
          disabled={googleLoading}
          className="w-full bg-white border border-primary text-foreground rounded-[100px] py-3 text-base font-medium hover:bg-secondary transition-colors disabled:opacity-50"
        >
          {googleLoading ? "Redirecting..." : "Continue with Google"}
        </button>

        <p className="text-center text-foreground text-sm mt-6">
          Don&apos;t have an account?{" "}
          <Link href="/auth/signup" className="text-primary font-medium hover:underline">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}
