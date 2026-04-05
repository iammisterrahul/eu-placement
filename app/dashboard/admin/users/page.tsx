"use client";

import Pagination, { usePagination } from "@/app/_components/ui/Pagination";
import { toggleBlacklistUser, updateUserRole } from "@/lib/actions/admin";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import toast from "react-hot-toast";
import AddRecruiterForm from "./_components/AddRecruiterForm";

type Profile = {
  id: string;
  full_name: string;
  email: string;
  role: string;
  is_blacklisted: boolean;
  created_at: string;
};

async function fetchProfiles(signal?: AbortSignal) {
  const res = await fetch("/api/admin/users", { signal });
  if (!res.ok) return [];
  const data = await res.json();
  return (data.profiles ?? []) as Profile[];
}

type ConfirmAction =
  | { type: "role"; userId: string; userName: string; newRole: string; oldRole: string }
  | { type: "blacklist"; userId: string; userName: string; isBlacklisted: boolean };

function ConfirmModal({
  action,
  onConfirm,
  onCancel,
  isPending,
}: {
  action: ConfirmAction;
  onConfirm: () => void;
  onCancel: () => void;
  isPending: boolean;
}) {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCancel();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onCancel]);

  const title =
    action.type === "role"
      ? "Change User Role"
      : action.isBlacklisted
        ? "Unblock User"
        : "Blacklist User";

  const message =
    action.type === "role"
      ? `Change ${action.userName}'s role from "${action.oldRole.replace("_", " ")}" to "${action.newRole.replace("_", " ")}"?`
      : action.isBlacklisted
        ? `Unblock ${action.userName}? They will be able to log in again.`
        : `Blacklist ${action.userName}? They will be unable to log in.`;

  const confirmLabel =
    action.type === "role"
      ? "Change Role"
      : action.isBlacklisted
        ? "Unblock"
        : "Blacklist";

  const isDanger = action.type === "blacklist" && !action.isBlacklisted;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onCancel();
      }}
    >
      <div className="bg-white rounded-2xl border border-primary/30 p-6 w-full max-w-md shadow-lg">
        <h2 className="text-lg font-semibold text-foreground mb-2">{title}</h2>
        <p className="text-foreground/70 text-sm mb-6">{message}</p>
        <div className="flex justify-end gap-3">
          <button
            onClick={onCancel}
            disabled={isPending}
            className="px-4 py-2 text-sm font-medium rounded-full border border-primary/30 text-foreground hover:bg-secondary transition-colors disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={isPending}
            className={`px-4 py-2 text-sm font-medium rounded-full text-white transition-colors disabled:opacity-50 ${
              isDanger
                ? "bg-red-600 hover:bg-red-700"
                : "bg-primary hover:bg-primary/90"
            }`}
          >
            {isPending ? "Processing..." : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function AdminUsersPage() {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<"newest" | "oldest" | "name_asc">("newest");
  const mountedRef = useRef(true);
  const [pendingAction, setPendingAction] = useState<ConfirmAction | null>(null);
  const [actionPending, setActionPending] = useState(false);
  const [selectResetKey, setSelectResetKey] = useState(0);
  const [page, setPage] = useState(1);

  useEffect(() => {
    mountedRef.current = true;
    const controller = new AbortController();
    fetchProfiles(controller.signal)
      .then((data) => {
        if (mountedRef.current) {
          setProfiles(data);
          setLoading(false);
        }
      })
      .catch(() => {
        if (mountedRef.current) setLoading(false);
      });
    return () => {
      mountedRef.current = false;
      controller.abort();
    };
  }, []);

  const refetchUsers = useCallback(async () => {
    setLoading(true);
    const data = await fetchProfiles();
    setProfiles(data);
    setLoading(false);
  }, []);

  const confirmAction = async () => {
    if (!pendingAction) return;
    setActionPending(true);

    if (pendingAction.type === "blacklist") {
      const result = await toggleBlacklistUser(pendingAction.userId);
      if (result.error) {
        toast.error(result.error);
      } else {
        toast.success(result.blacklisted ? "User blacklisted" : "User unblacklisted");
        refetchUsers();
      }
    } else {
      const result = await updateUserRole(
        pendingAction.userId,
        pendingAction.newRole as "job_seeker" | "recruiter" | "admin",
      );
      if (result.error) {
        toast.error(result.error);
      } else {
        toast.success("Role updated");
        refetchUsers();
      }
    }

    setActionPending(false);
    setPendingAction(null);
  };

  const filtered = useMemo(() => {
    let result = filter === "all"
      ? profiles
      : filter === "blacklisted"
        ? profiles.filter((p) => p.is_blacklisted)
        : profiles.filter((p) => p.role === filter);
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) => p.full_name.toLowerCase().includes(q) || p.email.toLowerCase().includes(q),
      );
    }
    result = [...result].sort((a, b) => {
      if (sort === "oldest") return new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
      if (sort === "name_asc") return a.full_name.localeCompare(b.full_name);
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });
    return result;
  }, [profiles, filter, search, sort]);

  const { paged, totalPages, currentPage } = usePagination(filtered, page);

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Manage Users</h1>
          <p className="text-foreground/50 text-sm mt-1">{profiles.length} total user{profiles.length !== 1 ? "s" : ""}</p>
        </div>
        <AddRecruiterForm onSuccess={refetchUsers} />
      </div>

      {/* Search & Sort */}
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <div className="relative flex-1">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/30" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-primary/15 bg-white text-sm text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary/30 transition-all"
          />
        </div>
        <select
          value={sort}
          onChange={(e) => { setSort(e.target.value as "newest" | "oldest" | "name_asc"); setPage(1); }}
          className="px-4 py-2.5 rounded-xl border border-primary/15 bg-white text-sm text-foreground/70 focus:outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary/30 transition-all cursor-pointer"
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="name_asc">Name A–Z</option>
        </select>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 mb-6">
        {["all", "job_seeker", "recruiter", "admin", "blacklisted"].map((f) => (
          <button
            key={f}
            onClick={() => { setFilter(f); setPage(1); }}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              filter === f
                ? "bg-primary text-white shadow-sm"
                : "bg-white border border-primary/15 text-foreground/70 hover:border-primary/30 hover:bg-primary/5"
            }`}
          >
            {f === "all" ? "All" : f === "blacklisted" ? "Blacklisted" : f.replace("_", " ").replace(/\b\w/g, (c) => c.toUpperCase())}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="w-8 h-8 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
        </div>
      ) : !filtered || filtered.length === 0 ? (
        <div className="text-center py-20">
          <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <svg className="w-7 h-7 text-primary/40" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
          </div>
          <p className="text-foreground/50 text-sm">No users found.</p>
        </div>
      ) : (
        <>
        <div className="overflow-x-auto">
          <table className="w-full bg-white rounded-2xl border border-primary/10 overflow-hidden shadow-sm">
            <thead>
              <tr className="border-b border-primary/10 bg-primary/3">
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-foreground/60 uppercase tracking-wider">
                  Name
                </th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-foreground/60 uppercase tracking-wider">
                  Email
                </th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-foreground/60 uppercase tracking-wider">
                  Role
                </th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-foreground/60 uppercase tracking-wider">
                  Status
                </th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-foreground/60 uppercase tracking-wider">
                  Joined
                </th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-foreground/60 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {paged.map((user) => (
                <tr
                  key={user.id}
                  className={`border-b border-primary/5 last:border-0 hover:bg-primary/2 transition-colors ${user.is_blacklisted ? "bg-red-50/50" : ""}`}
                >
                  <td className="px-5 py-3.5 text-sm font-medium text-foreground">
                    {user.full_name}
                  </td>
                  <td className="px-5 py-3.5 text-sm text-foreground/60">
                    {user.email}
                  </td>
                  <td className="px-5 py-3.5">
                    <select
                      key={`role-${user.id}-${selectResetKey}`}
                      value={user.role}
                      onChange={(e) =>
                        setPendingAction({
                          type: "role",
                          userId: user.id,
                          userName: user.full_name,
                          newRole: e.target.value,
                          oldRole: user.role,
                        })
                      }
                      className="text-xs bg-primary/5 text-primary px-2.5 py-1.5 rounded-lg border border-primary/15 focus:outline-none focus:ring-2 focus:ring-primary/10 cursor-pointer"
                    >
                      <option value="job_seeker">Job Seeker</option>
                      <option value="recruiter">Recruiter</option>
                      <option value="admin">Admin</option>
                    </select>
                  </td>
                  <td className="px-5 py-3.5">
                    {user.is_blacklisted ? (
                      <span className="text-xs bg-red-50 text-red-500 px-2.5 py-1 rounded-lg font-medium">
                        Blacklisted
                      </span>
                    ) : (
                      <span className="text-xs bg-green-50 text-green-600 px-2.5 py-1 rounded-lg font-medium">
                        Active
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-3.5 text-sm text-foreground/40">
                    {new Date(user.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                  </td>
                  <td className="px-5 py-3.5 flex items-center gap-2">
                    <Link
                      href={`/dashboard/admin/users/${user.id}`}
                      className="text-xs px-3 py-1.5 rounded-lg font-medium bg-primary/5 text-primary hover:bg-primary/10 transition-colors"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() =>
                        setPendingAction({
                          type: "blacklist",
                          userId: user.id,
                          userName: user.full_name,
                          isBlacklisted: user.is_blacklisted,
                        })
                      }
                      className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-colors ${
                        user.is_blacklisted
                          ? "bg-green-50 text-green-600 hover:bg-green-100"
                          : "bg-red-50 text-red-500 hover:bg-red-100"
                      }`}
                    >
                      {user.is_blacklisted ? "Unblock" : "Blacklist"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
          <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setPage} />
        </>
      )}

      {pendingAction && (
        <ConfirmModal
          action={pendingAction}
          onConfirm={confirmAction}
          onCancel={() => {
            setPendingAction(null);
            setSelectResetKey((k) => k + 1);
          }}
          isPending={actionPending}
        />
      )}
    </div>
  );
}
