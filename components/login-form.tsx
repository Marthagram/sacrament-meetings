// components/login-form.tsx
'use client';

import { useActionState } from 'react';
import { authenticate } from '@/lib/actions';
import { useSession } from 'next-auth/react';

export function UserGreeting() {
  const { data: session } = useSession();
  return <span>{session?.user?.name}</span>;
}
export function LoginForm() {
  const [errorMessage, formAction, isPending] = useActionState(
    authenticate,
    undefined,
  );

return (
  <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
    <form
      action={formAction}
      className="w-full max-w-md space-y-6 rounded-xl bg-white p-8 shadow-lg"
    >
      <div className="text-center">
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">
          Welcome Back
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          Sign in to your Sacrament Meeting Planner
        </p>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="email"
          className="block text-sm font-medium text-gray-700"
        >
          Email Address
        </label>
        <input
          id="email"
          type="email"
          name="email"
          required
          placeholder="Enter your email"
          className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      <div className="space-y-2">
        <label
          htmlFor="password"
          className="block text-sm font-medium text-gray-700"
        >
          Password
        </label>
        <input
          id="password"
          type="password"
          name="password"
          minLength={6}
          required
          placeholder="Enter your password"
          className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      <button
        aria-disabled={isPending}
        disabled={isPending}
        type="submit"
        className="w-full rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isPending ? 'Signing in...' : 'Sign In'}
      </button>

      {errorMessage && (
        <p
          role="alert"
          className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600"
        >
          {errorMessage}
        </p>
      )}
    </form>
  </div>
);
}