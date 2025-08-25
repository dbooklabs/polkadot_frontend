import { useRef, useState, useEffect } from "react";
import type { HTMLAttributes } from "react";

type UserBubbleProps = {
  text: string;
  className?: string;
} & HTMLAttributes<HTMLDivElement>;

export default function UserBubble({ text, className = "", ...rest }: UserBubbleProps) {
  const bubbleRef = useRef<HTMLDivElement>(null);
  const [roundedClass, setRoundedClass] = useState("rounded-full");
  const [paddingX, setPaddingX] = useState("px-4"); // default padding

  useEffect(() => {
    if (bubbleRef.current) {
      const lineHeight = 20; // matches leading-5 (1.25rem)
      const lines = Math.round(bubbleRef.current.clientHeight / lineHeight);

      // Map number of lines to a rounding class
      if (lines <= 1) setRoundedClass("rounded-full");
      else if (lines === 2) setRoundedClass("rounded-3xl");
      else if (lines === 3) setRoundedClass("rounded-2xl");
      else setRoundedClass("rounded-xl");

      // Adjust horizontal padding: reduce by 12px if multi-line
      setPaddingX(lines > 1 ? "px-3" : "px-4"); // px-4 = 16px, px-3 = 12px
    }
  }, [text]);

  return (
    <div className={["flex w-full justify-end", className].join(" ")} {...rest}>
      <div
        ref={bubbleRef}
        className={`max-w-[85%] md:max-w-[70%] 
          ${roundedClass} ${paddingX}
          bg-[#E5E5E570] py-1.5 
          text-m leading-6 text-[#3B3B3B] 
          border border-[#E5E5E530] 
          whitespace-pre-wrap break-words`}
      >
        {text}
      </div>
    </div>
  );
}
