"use client";

import { signOut } from "next-auth/react";

export default function DashboardSignOut() {
  return (
    <button
      onClick={() => signOut({ callbackUrl: "/" })}
      className="text-sm text-foreground hover:text-primary transition-colors"
    >
      Sign Out
    </button>
  );
}
