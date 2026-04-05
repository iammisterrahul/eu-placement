import { auth } from "@/lib/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/server";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import DashboardSignOut from "./_components/DashboardSignOut";

export default async function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  const session = await auth();
  if (!session?.user) redirect("/auth/signin");

  const role = session.user.role;

  // Fetch avatar
  const supabase = await createSupabaseAdminClient();
  const { data: profile } = await supabase
    .from("profiles")
    .select("avatar_url")
    .eq("id", session.user.id)
    .single();

  const avatarUrl = profile?.avatar_url as string | null;
  const initials = (session.user.name || "U")
    .split(" ")
    .map((w: string) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const navItems = [
    { label: "Dashboard", href: "/dashboard" },
    ...(role === "job_seeker"
      ? [
          { label: "My Profile", href: "/dashboard/profile" },
          { label: "Browse Jobs", href: "/jobs" },
          { label: "My Applications", href: "/dashboard/applications" },
        ]
      : []),
    ...(role === "recruiter"
      ? [
          { label: "My Profile", href: "/dashboard/profile" },
          { label: "My Jobs", href: "/dashboard/jobs" },
          { label: "Create Job", href: "/dashboard/jobs/create" },
        ]
      : []),
    ...(role === "admin"
      ? [
          { label: "Manage Jobs", href: "/dashboard/admin/jobs" },
          { label: "Job Postings", href: "/dashboard/admin/requirements" },
          { label: "Applications", href: "/dashboard/admin/resumes" },
          { label: "Manage Users", href: "/dashboard/admin/users" },
        ]
      : []),
  ];

  return (
    <div className="min-h-screen bg-secondary">
      {/* Top Nav */}
      <header className="bg-white border-b border-primary/10 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-3.5 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-foreground font-bold text-lg tracking-tight">
            <span className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white text-sm font-bold">EU</span>
            <span className="hidden sm:inline">EU Placement</span>
          </Link>
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-foreground/70 text-sm font-medium hover:text-primary hover:bg-primary/5 px-3.5 py-2 rounded-lg transition-all"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2.5 bg-secondary/80 rounded-full pl-1 pr-3 py-1">
              {avatarUrl ? (
                <Image
                  src={avatarUrl}
                  alt={session.user.name || "User"}
                  width={32}
                  height={32}
                  className="w-8 h-8 rounded-full object-cover ring-2 ring-white"
                />
              ) : (
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary text-xs font-semibold ring-2 ring-white">
                  {initials}
                </div>
              )}
              <span className="text-foreground text-sm font-medium hidden sm:inline">
                {session.user.name}
              </span>
            </div>
            <span className="text-xs bg-primary/10 text-primary px-2.5 py-1 rounded-full capitalize font-medium hidden sm:inline-block">
              {role.replace("_", " ")}
            </span>
            <DashboardSignOut />
          </div>
        </div>
        {/* Mobile nav */}
        <div className="md:hidden px-4 pb-3 flex gap-1.5 overflow-x-auto scrollbar-hide">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-foreground/70 text-xs font-medium bg-white border border-primary/15 px-3.5 py-2 rounded-lg whitespace-nowrap hover:border-primary/40 transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </header>

      {/* Content */}
      <main className="max-w-5xl mx-auto px-4 lg:px-6 py-8">{children}</main>
    </div>
  );
}
