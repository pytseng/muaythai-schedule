import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import { upsertMember } from "@/lib/r2";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [Google],
  session: { strategy: "jwt" },
  callbacks: {
    async jwt({ token, account, profile }) {
      // `account`/`profile` are only present on the sign-in request itself.
      if (account && profile?.sub) {
        token.sub = profile.sub;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user && token.sub) {
        session.user.id = token.sub;
      }
      return session;
    },
  },
  events: {
    async signIn({ user, account }) {
      if (account?.provider !== "google" || !user.id) return;
      try {
        await upsertMember({
          id: user.id,
          email: user.email ?? "",
          name: user.name ?? "",
          image: user.image ?? null,
        });
      } catch (e) {
        // Don't block sign-in if R2 is unreachable/misconfigured — log and move on.
        console.error("Failed to persist member to R2", e);
      }
    },
  },
});
