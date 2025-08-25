import React from "react";

interface ButtonSmallProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

export default function ButtonSmall({
  children,
  onClick,
  className = "",
  type = "button",
  disabled = false,
}: ButtonSmallProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`gradient-border box-border h-9 rounded-lg bg-[#000000] py-2 text-[14px] leading-5 font-semibold text-[#FFFFFF] shadow-[0_1px_2px_0px_rgba(10,13,18,0.05)] 
        transition-all duration-200 hover:bg-[#222222] active:scale-[0.98] sm:w-21.5 
        disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
    >
      {children}
    </button>
  );
}
