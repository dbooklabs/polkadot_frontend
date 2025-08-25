import { useEffect, useRef, useState } from "react";
import ChatHeading from "@/components/chat/ChatHeading";
import { QuickPrompts } from "@/components/chat/QuickPrompts";
import { quickPrompts } from "@/data/quickPrompts";
import ChatInputBubble, {
  type ChatInputBubbleHandle,
} from "@/components/chat/ChatInputBubble";
import UserBubble from "@/components/chat/UserBubble";
import AICanvasResponse from "@/components/chat/AICanvasResponse";
import ThinkingAnimation from "@/components/chat/ThinkingAnimation";
import { useAskAssistant } from "@/hooks/useAskAssistant";
import { useAuth } from "@/context/AuthContext";
import CompanyLogo from "@/components/navigation/CompanyLogo";
import { AskAssistantResponse } from "@/apis/common/types";

type Msg = {
  id: string;
  type: "user" | "ai";
  text: string;
  needsSignature?: boolean;
  payloadToSign?: string; // raw payload/message to sign
  askAssistantResponse?: AskAssistantResponse;
};

export default function AssistantHome() {
  const [composer, setComposer] = useState("");
  const [messages, setMessages] = useState<Msg[]>([]);
  const [introDismissed, setIntroDismissed] = useState(false);
  const inputRef = useRef<ChatInputBubbleHandle>(null);
  const listRef = useRef<HTMLDivElement | null>(null);
  const askMutation = useAskAssistant();
  const { account } = useAuth();

  const maxVisible = 100;

  const pushMessage = (
    text: string,
    type: "user" | "ai",
    apiResponse?: AskAssistantResponse
  ) => {
    const id = crypto.randomUUID();
    setMessages((prev) => {
      const next = [
        ...prev,
        { id, type, text, askAssistantResponse: apiResponse },
      ];
      return next.length > maxVisible
        ? next.slice(next.length - maxVisible)
        : next;
    });
  };

  const onSend = (text: string) => {
    pushMessage(text, "user");
    setComposer("");
    setIntroDismissed(true);

    if (!account?.address) {
      pushMessage(
        "Please connect your wallet first to use the assistant.",
        "ai"
      );
      return;
    }

    askMutation.mutate(
      { query: text, userAddress: account.address },
      {
        onSuccess: (data) => {
          console.log("onSuccessData", data);
          pushMessage(data.response, "ai", data);
        },
        onError: (error) => {
          pushMessage(`Error: ${error.message}`, "ai");
        },
      }
    );
  };

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages]);

  return (
    <div className="mx-auto flex min-h-[calc(100vh-56px)] max-w-5xl flex-col p-4 md:p-8">
      <div
        className={[
          "transition-all duration-300 ease-out",
          !introDismissed
            ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
            : "opacity-0 -translate-y-2 scale-[0.98] pointer-events-none",
          !introDismissed ? "max-h-[800px] mt-0" : "max-h-0 mt-0",
          "overflow-hidden",
        ].join(" ")}
        aria-hidden={introDismissed}
      >
        <ChatHeading />
        <QuickPrompts
          prompts={quickPrompts} // 👈 now clean
          onPromptSelect={(text) => {
            setComposer(text);
            inputRef.current?.focus();
          }}
          className="-mt-4"
        />
      </div>

      {/* Messages */}
      <div ref={listRef} className="flex-1 overflow-y-auto flex justify-center">
        {messages.length > 0 && (
          <div
            className="
        w-full
        max-w-[100%] sm:max-w-[540px] md:max-w-[720px] lg:max-w-[820px]
        px-2 sm:px-0
        space-y-3
      "
          >
            {messages.map((m) =>
              m.type === "user" ? (
                <UserBubble key={m.id} text={m.text} />
              ) : (
                <AICanvasResponse
                  key={m.id}
                  markdown={m.text}
                  askAssisstantResponse={m.askAssistantResponse}
                />
              )
            )}
            {/* Show thinking animation when mutation is in progress */}
            {askMutation.isPending && (
              <div className="flex items-start space-x-3 p-4">
                <CompanyLogo imageProps={{ className: "h-3" }} />
                <div className="flex-1">
                  <ThinkingAnimation />
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Composer */}
      <ChatInputBubble
        ref={inputRef}
        value={composer}
        onValueChange={setComposer}
        onSend={onSend}
        placeholder="Feel free to ask me anything…"
        autoFocus
        chatInputDisabled={askMutation.isPending}
      />
    </div>
  );
}
