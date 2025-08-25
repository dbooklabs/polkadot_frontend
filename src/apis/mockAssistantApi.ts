// src/api/assistantApi.ts
import { baseApi } from "./common/axios";
import { AskAssistantResponse } from "./common/types";

export type AskAssistantRequest = {
  query: string;
  userAddress: string;
};

export async function postAskAssistant(
  body: AskAssistantRequest
): Promise<AskAssistantResponse> {
  const response = await baseApi.post<AskAssistantResponse>(
    "https://polkadot.dbooklabs.com/api/bot/v2/query",
    body,
    {
      headers: {
        "Content-Type": "application/json",
      },
    }
  );

  return response.data;
}
