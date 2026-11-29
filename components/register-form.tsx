'use client';

import { useActionState } from 'react';
import { registerAccount, type RegistrationState } from '@/lib/actions';

const initialState: RegistrationState = {
  errors: {},
  message: null,
};

function FieldError({ errors, id }: { errors?: string[]; id: string }) {
  return (
    <div id={id} aria-live="polite" className="text-sm text-red-600">
      {errors?.map((error, index) => (
        <p key={`${id}-${index}`}>{error}</p>
      ))}
    </div>
  );
}

export function RegisterForm() {
  const [state, formAction, isPending] = useActionState(
    registerAccount,
    initialState,
  );

  return (
    <form action={formAction} className="w-full max-w-md space-y-5 rounded-xl bg-white p-8 shadow-lg">
      <h1 className="text-2xl font-bold">Create an Account</h1>

      <div>
        <label htmlFor="name" className="block text-sm font-medium">
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          aria-describedby="name-error"
          className="mt-1 w-full rounded-lg border px-4 py-3"
        />
        <FieldError id="name-error" errors={state.errors?.name} />
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          aria-describedby="email-error"
          className="mt-1 w-full rounded-lg border px-4 py-3"
        />
        <FieldError id="email-error" errors={state.errors?.email} />
      </div>

      <div>
        <label htmlFor="password" className="block text-sm font-medium">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          minLength={6}
          required
          aria-describedby="password-error"
          className="mt-1 w-full rounded-lg border px-4 py-3"
        />
        <FieldError id="password-error" errors={state.errors?.password} />
      </div>

      {state.message && (
        <p role="alert" className="text-sm text-red-600">
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white disabled:opacity-60"
      >
        {isPending ? 'Creating account...' : 'Create account'}
      </button>
    </form>
  );
}
