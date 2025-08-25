// src/services/assistantService.ts
import { postAskAssistant } from "@/apis/mockAssistantApi";
import { ApiError, BadRequestError } from "@/apis/common/errors";
import { logger } from "@/util/logger";
import { AskAssistantResponse } from "./common/types";

export function useAssistantService() {
  async function askAssistant(
    query: string | null,
    userAddress: string
  ): Promise<AskAssistantResponse> {
    if (!query) {
      logger.warn("askAssistant called without query", {
        context: "AssistantService",
      });
      throw new BadRequestError("Query is required");
    }

    if (!userAddress) {
      logger.warn("askAssistant called without userAddress", {
        context: "AssistantService",
      });
      throw new BadRequestError("User address is required");
    }

    try {
      const resp = await postAskAssistant({ query, userAddress });
      logger.info("Assistant responded", {
        context: "AssistantService",
        data: { query, userAddress },
      });
      return resp;
    } catch (err) {
      logger.error("askAssistant failed", {
        context: "AssistantService",
        data: { query, userAddress, err },
      });
      throw new ApiError("Assistant API error", 500);
    }
  }

  return { askAssistant };
}
