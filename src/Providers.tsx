import React from "react";
import { BrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { ScreenSizeProvider } from "./context/screensize-context";
import { LoaderProvider } from "./context/loader-context";
import { AuthProvider } from "./context/AuthContext"; // wraps entire app
const queryClient = new QueryClient();

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LoaderProvider>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <AuthProvider>
            <ScreenSizeProvider>{children}</ScreenSizeProvider>
          </AuthProvider>
        </BrowserRouter>
      </QueryClientProvider>
    </LoaderProvider>
  );
}
