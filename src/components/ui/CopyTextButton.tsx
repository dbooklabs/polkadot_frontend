import { useState } from "react";
import copyIcon from "../../assets/copy-06.svg";
import checkIcon from "../../assets/check.svg";
import { truncateAddressMiddle } from "../../util/truncateAddressMiddle";

interface CopyTextButtonProps {
  text: string;
  truncate?: boolean;
  variant?: "primary" | "secondary";
  disabled?: boolean;
}

export default function CopyTextButton({
  text,
  truncate = false,
  variant = "secondary",
  disabled = false,
}: CopyTextButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (disabled) return; // no copy on disabled
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // === Styles ===
  const baseClasses =
    "inline-flex items-center gap-1 rounded-md select-none border-none focus:outline-none transition-all duration-150 flex-wrap";

  const variantEnabled =
    variant === "primary"
      ? "pl-4 pr-5 py-1.5 bg-[#F9F9F9] text-sm font-medium tracking-normal leading-5 text-[#181D27] cursor-pointer hover:bg-[#F1F1F1] active:bg-[#E5E5E5]"
      : "p-0 text-[14px] leading-5 text-gray-700 cursor-pointer";

  const variantDisabled =
    variant === "primary"
      ? "pl-4 pr-5 py-1.5 bg-[#F9F9F9] text-sm font-medium tracking-normal leading-5 text-[#999999] line-through cursor-default"
      : "p-0 text-[14px] leading-5 text-[#999999] line-through cursor-default";

  const classes = `${baseClasses} ${disabled ? variantDisabled : variantEnabled}`;

  return (
    <button
      type="button"
      className={classes}
      onClick={handleCopy}
      aria-label="Copy text"
      disabled={disabled}
    >
      {/* Fixed-width for primary, wrapping for secondary */}
      <span
        className={`text-left font-mono ${
          variant === "primary"
            ? "min-w-[120px]" // still reserve width for primary
            : "break-all" // breaks long hashes naturally
        }`}
      >
        {truncate ? truncateAddressMiddle(text) : text}
      </span>

      {/* Icon */}
      {!disabled && (
        <img
          src={copied ? checkIcon : copyIcon}
          alt={copied ? "Copied!" : "Copy text"}
          className="h-4 w-4 transition-all duration-150"
        />
      )}
    </button>
  );
}
