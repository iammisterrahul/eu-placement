import Link from "next/link";

export default function UnauthorizedPage() {
  return (
    <div className="min-h-screen bg-secondary flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-[26px] border border-primary p-8 text-center">
        <h1 className="text-[28px] font-semibold text-foreground mb-4">
          Access Denied
        </h1>
        <p className="text-foreground text-base mb-6">
          You don&apos;t have permission to access this page.
        </p>
        <div className="flex gap-3 justify-center">
          <Link
            href="/"
            className="bg-white border border-primary text-foreground rounded-[100px] px-6 py-3 text-base font-medium hover:bg-secondary transition-colors"
          >
            Go Home
          </Link>
          <Link
            href="/dashboard"
            className="bg-primary text-secondary rounded-[100px] border border-border px-6 py-3 text-base font-medium hover:shadow-[-2px_-2px_16px_0_rgba(57,82,255,0.60),2px_2px_16px_0_rgba(0,0,0,0.50)] transition-shadow"
          >
            Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
