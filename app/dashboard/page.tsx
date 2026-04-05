import { auth } from "@/lib/auth";
import Link from "next/link";
import { redirect } from "next/navigation";
import AdminCharts from "./_components/AdminCharts";

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user) redirect("/auth/signin");

  const role = session.user.role;

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl lg:text-[28px] font-bold text-foreground">
          Welcome back, {session.user.name}
        </h1>
        <p className="text-foreground/60 text-sm mt-1">
          Here&apos;s what you can do from your dashboard.
        </p>
      </div>

      {role === "job_seeker" && (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <DashboardCard
            title="My Profile"
            description="Update your skills, experience, and resume"
            href="/dashboard/profile"
            icon={<IconUser />}
          />
          <DashboardCard
            title="Browse Jobs"
            description="Explore verified job opportunities in Europe"
            href="/jobs"
            icon={<IconBriefcase />}
          />
          <DashboardCard
            title="My Applications"
            description="Track your job applications"
            href="/dashboard/applications"
            icon={<IconClipboard />}
          />
        </div>
      )}

      {role === "recruiter" && (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <DashboardCard
            title="Company Profile"
            description="Update your company information"
            href="/dashboard/profile"
            icon={<IconUser />}
          />
          <DashboardCard
            title="Post a Job"
            description="Create a new job listing with rich descriptions"
            href="/dashboard/jobs/create"
            icon={<IconPlus />}
          />
          <DashboardCard
            title="My Job Listings"
            description="Manage your posted jobs and view applications"
            href="/dashboard/jobs"
            icon={<IconBriefcase />}
          />
        </div>
      )}

      {role === "admin" && (
        <div className="space-y-8">
          {/* Quick Links */}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <DashboardCard
              title="Manage Jobs"
              description="Review and approve/reject job postings"
              href="/dashboard/admin/jobs"
              icon={<IconBriefcase />}
            />
            <DashboardCard
              title="Manage Users"
              description="View and manage platform users"
              href="/dashboard/admin/users"
              icon={<IconUsers />}
            />
            <DashboardCard
              title="Public Jobs"
              description="View approved public job listings"
              href="/jobs"
              icon={<IconGlobe />}
            />
          </div>

          {/* Analytics Charts */}
          <div>
            <h2 className="text-lg font-semibold text-foreground mb-4">Platform Analytics</h2>
            <AdminCharts />
          </div>
        </div>
      )}
    </div>
  );
}

function DashboardCard({
  title,
  description,
  href,
  icon,
}: {
  title: string;
  description: string;
  href: string;
  icon: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="bg-white rounded-2xl border border-primary/10 p-6 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 transition-all duration-200 group"
    >
      <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4 group-hover:bg-primary group-hover:text-white transition-colors duration-200">
        {icon}
      </div>
      <h3 className="text-foreground text-base font-semibold group-hover:text-primary transition-colors">
        {title}
      </h3>
      <p className="text-foreground/60 text-sm mt-1.5 leading-relaxed">{description}</p>
    </Link>
  );
}

function IconUser() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

function IconBriefcase() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
      <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
    </svg>
  );
}

function IconClipboard() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
    </svg>
  );
}

function IconPlus() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}

function IconUsers() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function IconGlobe() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}
