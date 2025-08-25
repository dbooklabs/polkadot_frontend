// src/api/queryService.ts

import type { AxiosError } from "axios";
import { useAuthApi } from "./common/authApi";
import { ApiError, NotFoundError, BadRequestError } from "./common/errors";
import type { QueryCountData } from "./common/types";
import { logger } from "../util/logger";

/**
 * Domain‐grouped service for “query‐limit” functionality.
 * Uses useAuthApi() to get a fresh Privy token on each call.
 */
export function useQueryService() {
  const { get } = useAuthApi();

  /**
   * Fetch today’s LLM‐query count for a twitterId.
   * @throws BadRequestError if twitterId is empty
   * @throws NotFoundError if the endpoint returns 404
   * @throws ApiError for any other HTTP error
   */
  async function fetchQueryCount(
    twitterId: string | null,
  ): Promise<QueryCountData> {
    if (!twitterId) {
      logger.warn("fetchQueryCount called without twitterId", {
        context: "QueryService",
      });
      throw new BadRequestError("Twitter ID is required");
    }

    try {
      const resp = await get<{ data: QueryCountData }>(
        "/api/v2/user/checkDailyQueryLimit",
        { params: { twitter_id: twitterId } },
      );

      logger.info("Fetched query count", {
        context: "QueryService",
        data: { twitterId },
      });

      return resp.data.data;
    } catch (err) {
      const axiosErr = err as AxiosError<{ error: string }>;
      const status = axiosErr.response?.status ?? 500;
      const message = axiosErr.response?.data?.error ?? axiosErr.message;

      logger.error("fetchQueryCount failed", {
        context: "QueryService",
        data: { twitterId, status, message },
      });

      if (status === 404) {
        throw new NotFoundError(message);
      }
      throw new ApiError(message, status);
    }
  }

  return { fetchQueryCount };
}
