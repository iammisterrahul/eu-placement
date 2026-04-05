"use client";

import { getAdminDashboardStats } from "@/lib/actions/admin-stats";
import { useEffect, useState } from "react";
import {
    Bar,
    BarChart,
    CartesianGrid,
    Cell,
    Legend,
    Line,
    LineChart,
    Pie,
    PieChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";

type Stats = {
  totalUsers: number;
  totalJobs: number;
  totalApplications: number;
  roleCounts: { job_seeker: number; recruiter: number; admin: number };
  jobStatusCounts: { pending: number; approved: number; rejected: number };
  appStatusCounts: { applied: number; shortlisted: number; rejected: number };
  monthlyData: { month: string; users: number; jobs: number; applications: number }[];
};

const COLORS = {
  primary: "#2563eb",
  green: "#16a34a",
  amber: "#d97706",
  red: "#dc2626",
  blue: "#3b82f6",
  purple: "#7c3aed",
};

export default function AdminCharts() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAdminDashboardStats().then((result) => {
      if ("stats" in result && result.stats) setStats(result.stats);
      setLoading(false);
    });
  }, []);

  if (loading)
    return (
      <div className="flex items-center justify-center py-16">
        <div className="w-8 h-8 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
      </div>
    );

  if (!stats)
    return <p className="text-foreground/50 text-center py-10">Failed to load stats.</p>;

  const jobStatusData = [
    { name: "Pending", value: stats.jobStatusCounts.pending, color: COLORS.amber },
    { name: "Approved", value: stats.jobStatusCounts.approved, color: COLORS.green },
    { name: "Rejected", value: stats.jobStatusCounts.rejected, color: COLORS.red },
  ];

  const appStatusData = [
    { name: "Applied", value: stats.appStatusCounts.applied, color: COLORS.blue },
    { name: "Shortlisted", value: stats.appStatusCounts.shortlisted, color: COLORS.green },
    { name: "Rejected", value: stats.appStatusCounts.rejected, color: COLORS.red },
  ];

  const roleData = [
    { name: "Job Seekers", value: stats.roleCounts.job_seeker, color: COLORS.primary },
    { name: "Recruiters", value: stats.roleCounts.recruiter, color: COLORS.purple },
    { name: "Admins", value: stats.roleCounts.admin, color: COLORS.amber },
  ];

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard label="Total Users" value={stats.totalUsers} icon={<IconUsers />} color="bg-blue-50 text-blue-600" />
        <StatCard label="Total Jobs" value={stats.totalJobs} icon={<IconBriefcase />} color="bg-green-50 text-green-600" />
        <StatCard label="Total Applications" value={stats.totalApplications} icon={<IconClipboard />} color="bg-purple-50 text-purple-600" />
      </div>

      {/* Charts Row 1: Pie Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <ChartCard title="Jobs by Status">
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={jobStatusData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                {jobStatusData.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Applications by Status">
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={appStatusData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                {appStatusData.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Users by Role">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={roleData} barSize={36}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                {roleData.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Charts Row 2: Trends */}
      <ChartCard title="Monthly Trends (Last 6 Months)">
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={stats.monthlyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} />
            <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
            <Tooltip />
            <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12 }} />
            <Line type="monotone" dataKey="users" stroke={COLORS.primary} strokeWidth={2} dot={{ r: 4 }} name="Users" />
            <Line type="monotone" dataKey="jobs" stroke={COLORS.green} strokeWidth={2} dot={{ r: 4 }} name="Jobs" />
            <Line type="monotone" dataKey="applications" stroke={COLORS.purple} strokeWidth={2} dot={{ r: 4 }} name="Applications" />
          </LineChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  );
}

function StatCard({ label, value, icon, color }: { label: string; value: number; icon: React.ReactNode; color: string }) {
  return (
    <div className="bg-white rounded-2xl border border-primary/10 p-5 flex items-center gap-4">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
        {icon}
      </div>
      <div>
        <p className="text-2xl font-bold text-foreground">{value}</p>
        <p className="text-foreground/50 text-sm">{label}</p>
      </div>
    </div>
  );
}

function ChartCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-2xl border border-primary/10 p-5">
      <h3 className="text-foreground text-sm font-semibold mb-4">{title}</h3>
      {children}
    </div>
  );
}

function IconUsers() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function IconBriefcase() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" /><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
    </svg>
  );
}

function IconClipboard() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
    </svg>
  );
}
