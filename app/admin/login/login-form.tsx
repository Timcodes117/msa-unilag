"use client";

import { useActionState, useState } from "react";
import { Button } from "@/components/ui/button";
import { fieldClass } from "@/lib/utils";
import { emailCodeSignIn, login, type CodeState, type LoginState } from "../actions";

const initialLogin: LoginState = { error: null };
const initialCode: CodeState = { step: "email", email: "", error: null, notice: null };

function Alert({ children }: { children: string }) {
  return (
    <p role="alert" className="text-sm text-peach-strong">
      {children}
    </p>
  );
}

function PasswordForm() {
  const [state, action, pending] = useActionState(login, initialLogin);
  return (
    <form action={action} className="space-y-4">
      <label className="block space-y-1 text-sm">
        <span className="font-medium">Shared password</span>
        <input type="password" name="password" required autoComplete="current-password" className={fieldClass} />
      </label>
      {state.error ? <Alert>{state.error}</Alert> : null}
      <Button type="submit" disabled={pending} className="w-full">
        {pending ? "Signing in…" : "Sign in"}
      </Button>
    </form>
  );
}

function EmailCodeForm() {
  const [state, action, pending] = useActionState(emailCodeSignIn, initialCode);

  if (state.step === "email") {
    return (
      <form action={action} className="space-y-4">
        <input type="hidden" name="intent" value="send" />
        <label className="block space-y-1 text-sm">
          <span className="font-medium">Email</span>
          <input
            key={state.email}
            type="email"
            name="email"
            required
            autoComplete="email"
            defaultValue={state.email}
            className={fieldClass}
          />
        </label>
        {state.error ? <Alert>{state.error}</Alert> : null}
        <Button type="submit" disabled={pending} className="w-full">
          {pending ? "Sending code…" : "Email me a sign-in code"}
        </Button>
      </form>
    );
  }

  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="email" value={state.email} />
      {state.notice ? <p className="text-sm leading-relaxed text-slate-600">{state.notice}</p> : null}
      <label className="block space-y-1 text-sm">
        <span className="font-medium">6-digit code</span>
        <input
          name="code"
          required
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={7}
          autoFocus
          className={`${fieldClass} text-center text-lg tracking-[0.4em]`}
        />
      </label>
      {state.error ? <Alert>{state.error}</Alert> : null}
      <Button type="submit" name="intent" value="verify" disabled={pending} className="w-full">
        {pending ? "Checking…" : "Sign in"}
      </Button>
      <button
        type="submit"
        name="intent"
        value="restart"
        formNoValidate
        className="block w-full text-center text-xs text-slate-500 hover:text-slate-900 hover:underline"
      >
        Use a different email or send a new code
      </button>
    </form>
  );
}

export function LoginForm({ emailSignIn, passwordSignIn }: { emailSignIn: boolean; passwordSignIn: boolean }) {
  const [usePassword, setUsePassword] = useState(!emailSignIn);

  if (!emailSignIn && !passwordSignIn) {
    return <Alert>Admin sign-in is not set up. See the hosting settings: SESSION_SECRET and ADMIN_PASSWORD or RESEND_API_KEY.</Alert>;
  }

  return (
    <div className="space-y-5">
      {usePassword ? <PasswordForm /> : <EmailCodeForm />}
      {emailSignIn && passwordSignIn ? (
        <button
          type="button"
          onClick={() => setUsePassword((value) => !value)}
          className="block w-full text-center text-xs text-slate-500 hover:text-slate-900 hover:underline"
        >
          {usePassword ? "Sign in with an email code instead" : "Emergency: use the shared password"}
        </button>
      ) : null}
    </div>
  );
}
