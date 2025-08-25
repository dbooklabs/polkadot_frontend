import { useState } from "react";

interface TooltipProps {
  message: string;
  children: React.ReactNode;
}

export default function Tooltip({ message, children }: TooltipProps) {
  const [visible, setVisible] = useState(false);

  const positionClass = "bottom-full left-1/2 -translate-x-1/2 mb-2"; 
  // Always above, centered — you can tweak

  return (
    <div
      className="relative inline-block"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      onFocus={() => setVisible(true)}
      onBlur={() => setVisible(false)}
      tabIndex={0} // focusable for keyboard accessibility
    >
      {children}
      {visible && (
        <div
          className={`absolute z-10 w-full max-w-[300px] min-w-[200px] rounded-md bg-gray-900 px-3 py-2 text-xs break-words whitespace-normal text-white sm:w-auto ${positionClass}`}
        >
          {message}
        </div>
      )}
    </div>
  );
}
