import type { ReactNode } from "react";
import TopBar from "../components/navigation/Topbar";

export default function AppLayoutMobile({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen w-full flex-col">
      {/* Fixed top bar */}
      <div className="fixed top-0 left-0 z-50 w-full md:hidden">
        <TopBar />
      </div>
      {/* Scrollable content without rubber-band bounce */}
      <main className="-webkit-overflow-scrolling-touch flex-1 overflow-y-auto overscroll-none p-4 pt-16">
        {children}
      </main>
    </div>
  );
}
