// src/components/ui/Wallpaper.tsx
import React from "react";

interface WallpaperProps {
  pattern: string;            // SVG path
  size?: string;              // Pattern size (default 200px)
  overlayClassName?: string;  // Optional overlay (e.g., bg-white/70)
  children?: React.ReactNode;
  bgColor?: string;           // Background color behind the pattern
}

export default function Wallpaper({
  pattern,
  size = "200px",
  overlayClassName,
  children,
  bgColor = "#ffffff",
}: WallpaperProps) {
  return (
    <div
      className="w-full h-screen"
      style={{
        backgroundImage: `url(${pattern})`,
        backgroundRepeat: "repeat",
        backgroundSize: size,
        backgroundColor: bgColor,
      }}
    >
      {overlayClassName ? (
        <div className={`w-full h-full ${overlayClassName}`}>{children}</div>
      ) : (
        children
      )}
    </div>
  );
}
