import type { ReactNode } from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../lib/auth";

function initials(name: string | null, email: string | null): string {
  const source = name?.trim() || email?.trim() || "U";
  const parts = source.split(/[\s@._-]+/).filter(Boolean);
  const letters = (parts[0]?.[0] ?? "U") + (parts[1]?.[0] ?? "");
  return letters.toUpperCase();
}

function AccountMenu() {
  const { user, loading, signOut } = useAuth();

  if (loading) {
    return <span className="meta">Checking…</span>;
  }

  if (!user) {
    return (
      <NavLink to="/login" className="btn btn-primary btn-small">
        Sign in
      </NavLink>
    );
  }

  return (
    <div className="account">
      {user.photoURL ? (
        <img className="avatar" src={user.photoURL} alt="" referrerPolicy="no-referrer" />
      ) : (
        <span className="avatar avatar-fallback">{initials(user.displayName, user.email)}</span>
      )}
      <span className="account-name">{user.displayName || user.email}</span>
      <button type="button" className="text-btn" onClick={() => void signOut()}>
        Sign out
      </button>
    </div>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="shell">
      <header className="top">
        <NavLink to="/" className="brand">
          <span className="brand-mark">CC</span>
          <span className="brand-name">CCAT Prepare</span>
        </NavLink>
        <nav className="nav">
          <NavLink to="/study">How it works</NavLink>
          <NavLink to="/practice">Practice</NavLink>
          <NavLink to="/mock-tests">Mock exams</NavLink>
        </nav>
        <AccountMenu />
      </header>
      <main className="main">{children}</main>
      <footer className="foot">
        <p>
          Unofficial CCAT-style practice for Canadian gifted-program screening. Not affiliated with the
          Canadian Cognitive Abilities Test, Nelson, or any school board. Question items are visible only
          after you sign in.
        </p>
      </footer>
    </div>
  );
}
