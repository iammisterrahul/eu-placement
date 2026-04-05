import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";

const protectedRoutes: Record<string, string[]> = {
  "/dashboard": ["job_seeker", "recruiter", "admin"],
  "/dashboard/profile": ["job_seeker", "recruiter", "admin"],
  "/dashboard/applications": ["job_seeker", "admin"],
  "/dashboard/jobs/create": ["recruiter", "admin"],
  "/dashboard/jobs": ["recruiter", "admin"],
  "/dashboard/admin": ["admin"],
  "/dashboard/admin/requirements": ["admin"],
  "/dashboard/admin/resumes": ["admin"],
  "/dashboard/admin/users": ["admin"],
  "/dashboard/admin/jobs": ["admin"],
};

export default auth((req) => {
  const { pathname } = req.nextUrl;

  // Check if route requires auth
  const matchedRoute = Object.keys(protectedRoutes).find(
    (route) => pathname === route || pathname.startsWith(route + "/"),
  );

  if (matchedRoute) {
    if (!req.auth) {
      const signInUrl = new URL("/auth/signin", req.url);
      signInUrl.searchParams.set("callbackUrl", pathname);
      return NextResponse.redirect(signInUrl);
    }

    const allowedRoles = protectedRoutes[matchedRoute];
    const userRole = req.auth.user?.role;

    if (userRole && !allowedRoles.includes(userRole)) {
      return NextResponse.redirect(new URL("/unauthorized", req.url));
    }
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/dashboard/:path*"],
};
