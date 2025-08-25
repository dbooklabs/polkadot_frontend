// src/hooks/useAskAssistant.ts
import { useMutation } from "@tanstack/react-query";
import { useAssistantService } from "@/apis/assistantService";

export function useAskAssistant() {
  const { askAssistant } = useAssistantService();

  return useMutation({
    mutationFn: ({
      query,
      userAddress,
    }: {
      query: string;
      userAddress: string;
    }) => askAssistant(query, userAddress),
  });
}
