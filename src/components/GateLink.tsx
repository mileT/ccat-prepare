import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../lib/auth";

export function GateLink({
  to,
  className,
  children,
}: {
  to: string;
  className?: string;
  children: ReactNode;
}) {
  const { user } = useAuth();
  if (user) {
    return (
      <Link className={className} to={to}>
        {children}
      </Link>
    );
  }
  return (
    <Link className={className} to="/login" state={{ from: to }}>
      {children}
    </Link>
  );
}
