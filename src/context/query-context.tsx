// src/context/QueryContext.tsx
import { createContext, useContext, ReactNode } from "react";
import { useQueryCount } from "../hooks/useQueryCount";

interface QueryContextType {
  queryCount: number;
  limit: number;
  isOverride: boolean;
  hasReachedLimit: boolean;
  refetchQueryCount: () => void;
  isFetching: boolean;
}

interface QueryContextProviderProps {
  children: ReactNode;
  twitterId: string | null;
}

const QueryContext = createContext<QueryContextType | undefined>(undefined);

export function useQueryContext() {
  const ctx = useContext(QueryContext);
  if (!ctx) {
    throw new Error("useQueryContext must be used within QueryContextProvider");
  }
  return ctx;
}

export function QueryContextProvider({
  children,
  twitterId,
}: QueryContextProviderProps) {
  // 1) Use our custom hook
  const { data, isFetching, refetch } = useQueryCount(twitterId);
  console.log("QueryContextProvider data:", data, "isFetching:", isFetching);

  // 2) Map the raw query data into the shape your context expects
  const value: QueryContextType = {
    queryCount: data?.queryCount ?? 0,
    limit: data?.limit ?? 0,
    isOverride: data?.isOverride ?? false,
    hasReachedLimit: data?.hasReachedLimit ?? false,
    refetchQueryCount: () => refetch(),
    isFetching,
  };

  return (
    <QueryContext.Provider value={value}>
      {children}
    </QueryContext.Provider>
  );
}
