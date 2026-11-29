// Auth.js route protection for the meeting app.
import NextAuth from 'next-auth';
import { authConfig } from './auth.config';

export default NextAuth(authConfig).auth;

export const config = {
  // Run the proxy on all routes except static files and Next.js internals.
  matcher: ['/((?!api|_next/static|_next/image|.*\\.png$).*)'],
};