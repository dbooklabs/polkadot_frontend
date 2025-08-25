import { createContext, useContext, type ReactNode } from "react";
import { usePolkadotConnect } from "../hooks/usePolkadotConnect";

type AuthContextValue = ReturnType<typeof usePolkadotConnect>;

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const value = usePolkadotConnect();
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within <AuthProvider>");
  return ctx;
}
