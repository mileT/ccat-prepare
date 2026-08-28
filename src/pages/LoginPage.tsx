import { useState, type FormEvent } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { useAuth, type AuthProviderId } from "../lib/auth";

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5c-.3 1.5-1.2 2.8-2.6 3.7v3h4.2c2.5-2.3 3.9-5.7 3.9-9.8z" />
      <path fill="#34A853" d="M12 24c3.2 0 5.9-1 7.9-2.9l-4.2-3c-1.2.8-2.6 1.3-3.7 1.3-2.9 0-5.3-1.9-6.2-4.5H1.5v3.1C3.5 21.4 7.5 24 12 24z" />
      <path fill="#FBBC05" d="M5.8 14.9c-.2-.7-.4-1.4-.4-2.1s.1-1.5.4-2.1V7.6H1.5C.5 9.5 0 10.7 0 12.8s.5 3.3 1.5 5.2l4.3-3.1z" />
      <path fill="#EA4335" d="M12 4.8c1.7 0 3.3.6 4.5 1.8l3.4-3.4C17.9 1.2 15.2 0 12 0 7.5 0 3.5 2.6 1.5 6.4l4.3 3.1C6.7 6.8 9.1 4.8 12 4.8z" />
    </svg>
  );
}

function FacebookMark() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path
        fill="currentColor"
        d="M24 12.1C24 5.4 18.6 0 12 0S0 5.4 0 12.1C0 18.1 4.4 23.1 10.1 24v-8.4H7.1v-3.5h3V9.4c0-3 1.8-4.6 4.5-4.6 1.3 0 2.6.2 2.6.2v2.9h-1.5c-1.5 0-1.9.9-1.9 1.9v2.2h3.3l-.5 3.5h-2.8V24C19.6 23.1 24 18.1 24 12.1z"
      />
    </svg>
  );
}

function AppleMark() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path
        fill="currentColor"
        d="M16.4 12.6c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.2-2.8.8-3.5.8s-1.8-.8-3-.8c-1.5 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.7 2.3 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7 2-.1 2.9-2.3c.7-1.1 1-2.1 1-2.2-.1 0-1.9-.7-1.9-3.1zM14.7 6.3c.6-.8 1.1-1.9 1-3-.9 0-2.1.6-2.7 1.4-.6.7-1.1 1.8-1 2.9 1 0 2.1-.6 2.7-1.3z"
      />
    </svg>
  );
}

function returnPath(from: unknown): string {
  return typeof from === "string" && from.startsWith("/") ? from : "/practice";
}

export function LoginPage() {
  const { user, loading, configured, error, signInWithProvider, signInWithEmail, registerWithEmail, clearError } =
    useAuth();
  const location = useLocation();
  const next = returnPath((location.state as { from?: unknown } | null)?.from);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState<"signin" | "register">("signin");
  const [busy, setBusy] = useState<AuthProviderId | "email" | null>(null);

  if (!loading && user) {
    return <Navigate to={next} replace />;
  }

  const run = async (action: () => Promise<void>, key: AuthProviderId | "email") => {
    setBusy(key);
    try {
      await action();
    } catch {
      // Error text is stored on auth context.
    } finally {
      setBusy(null);
    }
  };

  const onEmail = (event: FormEvent) => {
    event.preventDefault();
    void run(
      () => (mode === "register" ? registerWithEmail(email, password) : signInWithEmail(email, password)),
      "email",
    );
  };

  return (
    <div className="page login-page">
      <p className="kicker">Account required</p>
      <h1>Sign in to see the questions</h1>
      <p className="lead">
        Practice items and mock exams are only available after you sign in. Use the account you already have.
      </p>

      {!configured ? (
        <details className="panel">
          <summary>Connect Google, Facebook, and Apple sign-in</summary>
          <p>
            Create a Firebase web app, then paste its keys into <code>.env.local</code>. Enable Google,
            Facebook, Apple, and Email under Authentication → Sign-in method.
          </p>
          <pre className="env-sample">{`VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_APP_ID=`}</pre>
          <p className="meta">Restart the dev server after saving. Keep localhost in Authorized domains.</p>
        </details>
      ) : null}

      {error ? (
        <div className="explain no">
          <strong>Could not sign in</strong>
          <p>{error}</p>
        </div>
      ) : null}

      <div className="provider-stack">
        <button
          type="button"
          className="provider-btn google"
          disabled={!configured || busy != null}
          onClick={() => void run(() => signInWithProvider("google"), "google")}
        >
          <GoogleMark />
          {busy === "google" ? "Opening Google…" : "Continue with Google"}
        </button>
        <button
          type="button"
          className="provider-btn facebook"
          disabled={!configured || busy != null}
          onClick={() => void run(() => signInWithProvider("facebook"), "facebook")}
        >
          <FacebookMark />
          {busy === "facebook" ? "Opening Facebook…" : "Continue with Facebook"}
        </button>
        <button
          type="button"
          className="provider-btn apple"
          disabled={!configured || busy != null}
          onClick={() => void run(() => signInWithProvider("apple"), "apple")}
        >
          <AppleMark />
          {busy === "apple" ? "Opening Apple…" : "Continue with Apple"}
        </button>
      </div>

      <p className="or-line">or use email</p>

      <form className="panel auth-form" onSubmit={onEmail}>
        <label>
          Email
          <input
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => {
              clearError();
              setEmail(event.target.value);
            }}
            required
          />
        </label>
        <label>
          Password
          <input
            type="password"
            autoComplete={mode === "register" ? "new-password" : "current-password"}
            value={password}
            onChange={(event) => {
              clearError();
              setPassword(event.target.value);
            }}
            minLength={6}
            required
          />
        </label>
        <button type="submit" className="btn btn-primary" disabled={!configured || busy != null}>
          {busy === "email" ? "Please wait…" : mode === "register" ? "Create account" : "Sign in with email"}
        </button>
        <button
          type="button"
          className="text-btn"
          onClick={() => {
            clearError();
            setMode(mode === "register" ? "signin" : "register");
          }}
        >
          {mode === "register" ? "Already have an account? Sign in" : "Need an account? Create one"}
        </button>
      </form>

      <p>
        <Link to="/study">Read how the exam works first</Link>
      </p>
    </div>
  );
}
