
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut, useSession } from 'next-auth/react';

export default function NavLinks() {
  const pathname = usePathname();
  const { data: session, status } = useSession();

  return (
    <nav aria-label="Primary" className="nav">
      <ul className="flex gap-6">
        <li>
          <Link
            href="/"
            className={pathname === '/' ? 'nav-link active' : 'nav-link'}
          >
            Home
          </Link>
        </li>

        <li>
          <Link
            href="/meetings"
            className={pathname === '/meetings' ? 'nav-link active' : 'nav-link'}
          >
            Meetings
          </Link>
        </li>

        <li>
          <Link
            href="/meetings/current"
            className={
              pathname === '/meetings/current'
                ? 'nav-link active'
                : 'nav-link'
            }
          >
            Current Meeting
          </Link>
        </li>

        {status === 'unauthenticated' && (
          <>
            <li>
              <Link
                href="/login"
                className={pathname === '/login' ? 'nav-link active' : 'nav-link'}
              >
                Sign In
              </Link>
            </li>
            <li>
              <Link
                href="/register"
                className={pathname === '/register' ? 'nav-link active' : 'nav-link'}
              >
                Register
              </Link>
            </li>
          </>
        )}

        {session && (
          <li>
            <button
              type="button"
              onClick={() => signOut({ callbackUrl: '/' })}
              className="nav-link"
            >
              Log out
            </button>
          </li>
        )}
      </ul>
    </nav>
  );
}
