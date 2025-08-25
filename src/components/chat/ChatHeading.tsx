import type { ReactNode } from "react";

type ChatHeadingProps = {
  title?: ReactNode; // allows rich nodes if needed
  headline?: ReactNode; // large, multi-line H1
  description?: ReactNode; // helper text under heading
  className?: string;
};

export default function ChatHeading({
  title = "Hello!",
  headline = "How can I help you today?",
  description = "Choose one of the common prompts below or start with your own",
  className = "",
}: ChatHeadingProps) {
  return (
    <section
      className={["mx-auto max-w-4xl px-3 md:px-6 gap-4", className].join(" ")}
    >
      <div className="mb-6 md:mb-8">
        <div className="flex flex-col gap-2 text-3xl tracking-normal font-semibold text-[#121212] md:text-6xl">
          <h1>{title}</h1>
          <h1>{headline}</h1>
        </div>
        {description ? (
          <p className="mt-3 max-w-prose text-m font-medium leading-6 text-[#5E5E5E]">
            Choose one of the common prompts below <br /> or start with your own
          </p>
        ) : null}
      </div>
    </section>
  );
}
