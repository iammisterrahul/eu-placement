import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-secondary flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-[80px] lg:text-[120px] font-semibold text-primary leading-none">
          404
        </h1>
        <h2 className="text-[22px] lg:text-[28px] font-semibold text-foreground mt-2">
          Page Not Found
        </h2>
        <p className="text-foreground/60 text-base mt-2 max-w-md mx-auto">
          The page you are looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-block mt-6 bg-primary text-secondary rounded-[100px] px-6 py-2.5 text-base font-medium"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
