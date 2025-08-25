import type { ReactNode, HTMLAttributes } from "react";

export type QuickPrompt = {
  id: string;
  /** Text to insert into the input */
  text: string;
  /** Visible label (defaults to text if omitted) */
  label?: string;
  hint?: string;
  icon?: ReactNode; // optional trailing icon
};

export function QuickPrompts({
  prompts = [],
  onPromptSelect,
  className = "",
  ...rest
}: {
  prompts?: QuickPrompt[];
  onPromptSelect: (text: string) => void;   // ✅ renamed
} & Omit<HTMLAttributes<HTMLDivElement>, "onSelect">) {   // ✅ exclude DOM onSelect
  if (!prompts.length) return null;

  return (
    <div
      className={["mx-auto max-w-4xl px-3 md:px-6", className].join(" ")}
      {...rest}
    >
      <div className="flex flex-wrap gap-3 md:gap-4">
        {prompts.map((p) => (
          <QuickPromptCard key={p.id} prompt={p} onPromptSelect={onPromptSelect} />
        ))}
      </div>
    </div>
  );
}

export function QuickPromptCard({
  prompt,
  onPromptSelect,
  className = "",
}: {
  prompt: QuickPrompt;
  onPromptSelect: (text: string) => void;
  className?: string;
}) {
  const label = prompt.label ?? prompt.text;

  return (
    <button
      type="button"
      onClick={() => onPromptSelect(prompt.text)}   // ✅ string only
      className={[
        "group w-[172px] h-[136px] rounded-xl border border-[#E5E7EB] bg-white",
        "py-5 px-4 text-left shadow-sm transition-all",
        "hover:border-[#D1D5DB] hover:shadow-md active:scale-[0.98]",
        className,
      ].join(" ")}
    >
      <div className="flex justify-between h-full">
        <div className="min-w-0">
          <div className="text-sm font-semibold text-[#111827]">{label}</div>
          {prompt.hint ? (
            <div className="mt-1 truncate text-xs text-[#6B7280]">
              {prompt.hint}
            </div>
          ) : null}
        </div>
        {prompt.icon ? (
          <div className="ml-3 text-[#6B7280]">{prompt.icon}</div>
        ) : null}
      </div>
    </button>
  );
}

