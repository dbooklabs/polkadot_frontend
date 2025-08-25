import { useAuth } from "../../context/AuthContext";
import type { ReactNode } from "react";
import LoginPage from "../../pages/LoginPage";

interface AuthGateProps {
  children: ReactNode;
}

export function AuthGate({ children }: AuthGateProps) {
  const { ready, authenticated } = useAuth();
  if (!ready) return null;
  if (!authenticated) return <LoginPage />;
  return <>{children}</>;
}

AuthGate.displayName = "AuthGate";
