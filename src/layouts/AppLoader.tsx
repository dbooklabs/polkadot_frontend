import React from "react";
import { useLoader } from "../context/loader-context";
import LoadingScreen from "../pages/LoadingScreen";

interface AppLoaderProps {
  children: React.ReactNode;
}

/**
 * Top-level loader that blocks the entire app when:
 * – Privy SDK is not yet ready
 * – any global “loading” flag from useLoader() is true
 */
export function AppLoader({ children }: AppLoaderProps) {
  const { loading } = useLoader();

  if (loading) {
    return <LoadingScreen />;
  }

  return <>{children}</>;
}

AppLoader.displayName = "AppLoader";
