import type { NextAuthConfig } from 'next-auth';

export const authConfig = {
  pages: {
    signIn: '/login',
  },

  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;

      const isAdminRoute =
        nextUrl.pathname === '/meetings/new' ||
        /^\/meetings\/[^/]+\/edit$/.test(nextUrl.pathname);

      if (isAdminRoute && !isLoggedIn) {
        return false;
      }

      if (isLoggedIn && nextUrl.pathname === '/login') {
        return Response.redirect(new URL('/meetings', nextUrl));
      }

      return true;
    },
  },

  providers: [],
} satisfies NextAuthConfig;