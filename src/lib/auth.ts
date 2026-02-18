import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import Credentials from "next-auth/providers/credentials";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
    Credentials({
      name: "Email",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        try {
          const res = await fetch(
            `${process.env.API_URL || "http://localhost:8080"}/v1/auth/login`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                email: credentials.email,
                password: credentials.password,
              }),
            }
          );

          if (!res.ok) return null;

          const result = await res.json();
          const { user, tokens } = result.data;

          return {
            id: user.id,
            email: user.email,
            name: user.name,
            accessToken: tokens.access_token,
            refreshToken: tokens.refresh_token,
            accessTokenExpires: Date.now() + tokens.expires_in * 1000,
            tier: user.tier,
          };
        } catch {
          return null;
        }
      },
    }),
  ],

  callbacks: {
    async jwt({ token, user, account }) {
      // Initial sign-in
      if (account && user) {
        if (account.provider === "google") {
          // Exchange Google token for Stoa API tokens
          try {
            const res = await fetch(
              `${process.env.API_URL || "http://localhost:8080"}/v1/auth/oauth`,
              {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  provider: account.provider,
                  providerToken: account.access_token,
                  idToken: account.id_token,
                }),
              }
            );
            if (res.ok) {
              const data = await res.json();
              token.accessToken = data.data.tokens.access_token;
              token.refreshToken = data.data.tokens.refresh_token;
              token.accessTokenExpires =
                Date.now() + data.data.tokens.expires_in * 1000;
              token.userId = data.data.user.id;
              token.tier = data.data.user.tier;
            }
          } catch {
            // Fall through with default token
          }
        } else {
          // Credentials provider
          const u = user as {
            accessToken?: string;
            refreshToken?: string;
            accessTokenExpires?: number;
            tier?: string;
          };
          token.accessToken = u.accessToken;
          token.refreshToken = u.refreshToken;
          token.accessTokenExpires = u.accessTokenExpires;
          token.userId = user.id;
          token.tier = u.tier;
        }

        return token;
      }

      // Return previous token if not expired
      if (
        typeof token.accessTokenExpires === "number" &&
        Date.now() < token.accessTokenExpires
      ) {
        return token;
      }

      // Attempt to refresh the token
      try {
        const res = await fetch(
          `${process.env.API_URL || "http://localhost:8080"}/v1/auth/refresh`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              refresh_token: token.refreshToken,
            }),
          }
        );

        if (res.ok) {
          const data = await res.json();
          token.accessToken = data.data.tokens.access_token;
          token.refreshToken = data.data.tokens.refresh_token;
          token.accessTokenExpires =
            Date.now() + data.data.tokens.expires_in * 1000;
        }
      } catch {
        // Token refresh failed
        token.error = "RefreshAccessTokenError";
      }

      return token;
    },

    async session({ session, token }) {
      return {
        ...session,
        accessToken: token.accessToken as string,
        userId: token.userId as string,
        tier: token.tier as string,
        error: token.error,
      };
    },
  },

  pages: {
    signIn: "/login",
    error: "/login",
  },

  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
});
