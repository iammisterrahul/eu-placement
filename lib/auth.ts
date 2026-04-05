import { createSupabaseAdminClient } from "@/lib/supabase/server";
import type { UserRole } from "@/lib/types/database";
import bcrypt from "bcryptjs";
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      name: string;
      email: string;
      role: UserRole;
    };
  }
  interface User {
    role: UserRole;
  }
}

declare module "next-auth" {
  interface JWT {
    id: string;
    role: UserRole;
  }
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  pages: {
    signIn: "/auth/signin",
    error: "/auth/error",
  },
  session: {
    strategy: "jwt",
  },
  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET,
    }),
    Credentials({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        const supabase = await createSupabaseAdminClient();

        // Look up user by email
        const { data: profile } = await supabase
          .from("profiles")
          .select("id, full_name, email, role, password_hash, is_blacklisted")
          .eq("email", credentials.email as string)
          .single();

        if (!profile || !profile.password_hash) return null;
        if (profile.is_blacklisted) return null;

        const isValid = await bcrypt.compare(
          credentials.password as string,
          profile.password_hash,
        );
        if (!isValid) return null;

        return {
          id: profile.id,
          name: profile.full_name,
          email: profile.email,
          role: profile.role as UserRole,
        };
      },
    }),
  ],
  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider === "google") {
        const supabase = await createSupabaseAdminClient();

        // Check if profile exists
        const { data: existing } = await supabase
          .from("profiles")
          .select("id, role, is_blacklisted")
          .eq("email", user.email!)
          .single();

        if (existing) {
          if (existing.is_blacklisted) {
            return "/auth/error?error=AccessDenied";
          }
          user.id = existing.id as string;
          user.role = existing.role as UserRole;
        } else {
          // Auto-create profile for new Google users (default: job_seeker)
          const { data: newProfile, error: insertError } = await supabase
            .from("profiles")
            .insert({
              full_name: user.name || user.email!.split("@")[0],
              email: user.email!,
              role: "job_seeker",
              avatar_url: user.image || null,
            })
            .select("id, role")
            .single();

          if (insertError || !newProfile) {
            return false;
          }

          // Create job_seeker row
          await supabase.from("job_seekers").insert({ user_id: newProfile.id });

          user.id = newProfile.id;
          user.role = newProfile.role as UserRole;
        }
      }
      return true;
    },
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id!;
        token.role = user.role;
      }
      return token;
    },
    async session({ session, token }) {
      session.user.id = token.id as string;
      session.user.role = token.role as UserRole;
      return session;
    },
  },
});
