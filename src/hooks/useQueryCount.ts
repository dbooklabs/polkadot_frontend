import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useQueryService } from "../apis/queryService";
import type { QueryCountData } from "../apis/common/types";

function getMsUntilNextUtcMidnight() {
  const now = new Date();
  const nextMidnight = new Date(
    Date.UTC(
      now.getUTCFullYear(),
      now.getUTCMonth(),
      now.getUTCDate() + 1,
      0,
      0,
      0,
      0,
    ),
  );
  return nextMidnight.getTime() - now.getTime();
}

export function useQueryCount(twitterId: string | null) {
  const { fetchQueryCount } = useQueryService();

  const query = useQuery<QueryCountData, Error>({
    queryKey: ["queryCount", twitterId],
    queryFn: async () => {
      if (!twitterId) throw new Error("Missing twitterId");
      return fetchQueryCount(twitterId);
    },
    enabled: Boolean(twitterId),
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
    retry: 5,
    networkMode: "offlineFirst",
    refetchInterval: 1000 * 60 * 1,
    
  });

  // ⏰ Schedule a midnight UTC refetch
  useEffect(() => {
    if (!twitterId) return;

    const timeout = setTimeout(() => {
      query.refetch();
    }, getMsUntilNextUtcMidnight());

    return () => clearTimeout(timeout);
  }, [twitterId, query]);

  return query;
}
