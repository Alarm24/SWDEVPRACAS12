import type { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const authOptions: NextAuthOptions = {
  session: { strategy: "jwt" },
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;
        try {
          const resp = await fetch(
            "https://a08-venue-explorer-backend-3.vercel.app/api/v1/auth/login",
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                email: credentials.email,
                password: credentials.password,
              }),
            }
          );
          if (!resp.ok) return null;
          const data = await resp.json();
          const userData = data?.user ?? data?.data ?? data ?? null;
          // Expect data to include token
          if (!data?.token) return null;
          return {
            id: userData?._id ?? userData?.id ?? "user",
            name: userData?.name ?? "Alice",
            email: userData?.email ?? credentials.email,
            token: data.token,
          } as any;
        } catch (e) {
          return null;
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.accessToken = (user as any).token;
        token.name = user.name;
        token.email = user.email;
      }
      return token;
    },
    async session({ session, token }) {
      (session as any).accessToken = token.accessToken;
      if (token.name) session.user!.name = token.name as string;
      if (token.email) session.user!.email = token.email as string;
      if (token.accessToken) (session.user as any).token = token.accessToken;
      return session;
    },
  },
};
