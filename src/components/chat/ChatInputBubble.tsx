import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  forwardRef,
  useImperativeHandle,
} from "react";

export type ChatInputBubbleHandle = {
  focus: () => void;
};

type ChatInputBubbleProps = {
  onSend: (text: string) => Promise<void> | void;
  value?: string;
  onValueChange?: (next: string) => void; // ✅ renamed to avoid conflict with DOM onChange
  initialValue?: string;
  placeholder?: string;
  maxLength?: number;
  isSending?: boolean;
  autoFocus?: boolean;
  className?: string;
  maxHeightPx?: number;
  chatInputDisabled?: boolean;
};

const ChatInputBubble = forwardRef<ChatInputBubbleHandle, ChatInputBubbleProps>(
  (
    {
      onSend,
      value: valueProp,
      onValueChange,
      initialValue = "",
      placeholder = "Ask anything",
      maxLength = 2000,
      isSending = false,
      autoFocus = false,
      className = "",
      maxHeightPx = 160,
      chatInputDisabled,
    },
    ref
  ) => {
    const isControlled = valueProp !== undefined;
    const [uncontrolled, setUncontrolled] = useState(initialValue);
    const value = isControlled ? valueProp! : uncontrolled;

    const setValue = useCallback(
      (next: string) => {
        if (isControlled) {
          onValueChange?.(next);
        } else {
          setUncontrolled(next);
        }
      },
      [isControlled, onValueChange]
    );

    const [composing, setComposing] = useState(false);
    const taRef = useRef<HTMLTextAreaElement | null>(null);
    const disabled = !!isSending || !!chatInputDisabled;

    useImperativeHandle(ref, () => ({
      focus: () => taRef.current?.focus(),
    }));

    const autosize = useCallback(() => {
      const el = taRef.current;
      if (!el) return;
      el.style.height = "0px";
      const natural = el.scrollHeight;
      const next = Math.min(natural, maxHeightPx);
      el.style.height = `${next}px`;
      el.style.overflowY = natural > maxHeightPx ? "auto" : "hidden";
    }, [maxHeightPx]);

    useEffect(() => {
      autosize();
    }, [value, autosize]);

    useEffect(() => {
      if (autoFocus) taRef.current?.focus();
    }, [autoFocus]);

    const handleSend = useCallback(async () => {
      const text = value.trim();
      if (!text || isSending || chatInputDisabled) return;
      await onSend(text);
      setValue("");
    }, [value, onSend, isSending, chatInputDisabled, setValue]);

    const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (disabled || composing || chatInputDisabled) return;
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        void handleSend();
      }
      if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
        e.preventDefault();
        void handleSend();
      }
    };

    const showPlaceholder = useMemo(() => value.length === 0, [value]);

    return (
      <div
        className={[
          "fixed bottom-0 z-50",
          "left-0 right-0 md:left-64",
          "backdrop-blur supports-[backdrop-filter]:bg-[#f9f9f9]",
          "px-3 md:px-4 pb-3 md:pb-4",
          className,
        ].join(" ")}
      >
        <div className="mx-auto flex w-full max-w-4xl items-end gap-2 rounded-xl border border-black/10 bg-white px-3 md:px-4 py-2 shadow-sm">
          <div className="relative flex-1 pb-1.5">
            {showPlaceholder && (
              <div
                className="pointer-events-none absolute inset-0 flex items-center text-[15px] leading-6 text-[#9CA3AF]"
                aria-hidden
              >
                {placeholder}
              </div>
            )}
            <textarea
              ref={taRef}
              rows={1}
              value={value}
              disabled={disabled || chatInputDisabled}
              onChange={(e) => {
                const next =
                  e.target.value.length > (maxLength ?? Infinity)
                    ? e.target.value.slice(0, maxLength)
                    : e.target.value;
                setValue(next);
              }}
              onKeyDown={onKeyDown}
              onCompositionStart={() => setComposing(true)}
              onCompositionEnd={() => setComposing(false)}
              className="block w-full resize-none overflow-hidden break-words bg-transparent text-[15px] leading-6 text-[#0F172A] placeholder-transparent outline-none"
              aria-label={placeholder}
              style={{
                minHeight: "24px",
                maxHeight: `${maxHeightPx}px`,
              }}
            />
          </div>

          <button
            type="button"
            onClick={() => void handleSend()}
            disabled={
              disabled || chatInputDisabled || value.trim().length === 0
            }
            className={[
              "flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-md active:scale-[0.98]",
              disabled || chatInputDisabled || value.trim().length === 0
                ? "bg-black/5 text-[#9CA3AF] cursor-not-allowed"
                : "bg-black text-white hover:bg-[#222]",
            ].join(" ")}
            aria-label="Send"
          >
            <SendIcon className="h-5 w-5" />
          </button>
        </div>
      </div>
    );
  }
);

export default ChatInputBubble;

function SendIcon(props: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={props.className}
      fill="none"
      stroke="currentColor"
    >
      <path d="M5 12h13" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M12 5l7 7-7 7"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
