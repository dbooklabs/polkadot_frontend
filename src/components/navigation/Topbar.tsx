import { useState, useEffect } from "react";
import CompanyLogo from "./CompanyLogo";
import Hamburger from "../icons/Hamburger";
import closeIcon from "../../assets/close.png";
import Sidebar from "./Sidebar";

export default function TopBar() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Lock background scroll when sidebar is open
  useEffect(() => {
    if (isSidebarOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isSidebarOpen]);

  return (
    <div className="bg-white">
      <div className="mb-8 box-border flex h-16 w-full items-center justify-between border-b-2 border-[#E9EAEB] px-4">
        <CompanyLogo />
        <div onClick={() => setIsSidebarOpen(true)} className="cursor-pointer">
          <Hamburger />
        </div>
      </div>

      {/* Overlay with close button */}
      <div
        className={`fixed inset-0 z-40 bg-[#0A0D12] backdrop-blur-lg transition-opacity duration-300 ${
          isSidebarOpen ? "visible opacity-70" : "invisible opacity-0 md:hidden"
        }`}
        onClick={() => setIsSidebarOpen(false)}
      >
        <button
          onClick={() => setIsSidebarOpen(false)}
          className={`fixed top-4 right-4 z-45 rounded-full p-3.5 transition-opacity duration-500 ${
            isSidebarOpen ? "opacity-100" : "opacity-0 md:hidden"
          }`}
        >
          <img
            src={closeIcon}
            alt="Close sidebar"
            className="h-3 w-3 text-white hover:text-gray-200"
          />
        </button>
      </div>

      {/* Sidebar with transition */}
      <Sidebar
        variant="mobile"
        onClose={() => setIsSidebarOpen(false)} 
        className={isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
      />
    </div>
  );
}
