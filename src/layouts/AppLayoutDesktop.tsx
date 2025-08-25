import type { ReactNode } from "react";
import Sidebar from "../components/navigation/Sidebar";

export default function AppLayoutDesktop({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-[#F9F9F9]">
      {/* Fixed Sidebar */}
      <div className="fixed top-0 left-0 h-full z-99">
      <Sidebar  />
      </div>

      {/* Main Content Area - pushed right by sidebar width */}
      <div className="ml-[311px] flex-1">
        <main className="flex flex-col gap-4 px-8 py-6">{children}</main>
      </div>
    </div>
  );
}
