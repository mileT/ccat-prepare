import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../lib/auth";
import { QuestionsProvider } from "../lib/questions";

export function ProtectedRoute() {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="page">
        <p className="kicker">Account</p>
        <h1>Checking sign-in…</h1>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: `${location.pathname}${location.search}` }} />;
  }

  return (
    <QuestionsProvider>
      <Outlet />
    </QuestionsProvider>
  );
}
