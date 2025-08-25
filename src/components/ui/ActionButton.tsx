import React from "react";

interface ActionButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  disabled?: boolean;
}

export default function ActionButton({
  children,
  disabled = false,
  className = "",
  ...props
}: ActionButtonProps) {
  return (
    <button
      {...props}
      disabled={disabled}
      className={
        "box-border w-auto rounded-xl border border-[#D5D7DA] py-2 px-4 text-[14px] leading-5 font-semibold text-[#414651] " +
        "shadow-[inset_0_0_1px_rgba(10,13,18,0.18),inset_0_-2px_0_rgba(10,13,18,0.05),0_1px_2px_rgba(10,13,18,0.05)] " +
        "transition-all duration-200 " +
        (disabled
          ? " opacity-50"
          : "hover:border-[#C1C4C9] hover:bg-[#F9F9F9] active:border-[#9EA3AE] active:bg-[#ECEDF0]") +
        " " +
        className
      }
    >
      {children}
    </button>
  );
}
