import CompanyLogo from "./CompanyLogo";
import QueryCount from "./QueryCount";
import SignOut from "./Signout";
import NavItem from "./NavItem";
import dashbardIcon from "../../assets/dashboard.png";
import { QueryContextProvider } from "../../context/query-context";

interface SidebarProps {
  className?: string;
  isMobileOpen?: boolean;
  variant?: "desktop" | "mobile";
  onClose?: () => void; 
}

export default function Sidebar({
  className = "",
  isMobileOpen = false,
  variant = "desktop",
  onClose, // <-- receive it
}: SidebarProps & { onClose?: () => void }) {
  
  const walletAddress = "16VbxmWjo7hZo8YS7vVm9k5Cpn25dpaReoL1XhvGryY1dVyt";
  const handleNavClick = () => {
    if (variant === "mobile" && onClose) onClose();
  };
  // Variant-based container styles
  const containerClasses =
    variant === "mobile"
      ? `fixed top-0 left-0 z-50 h-[100dvh] w-5/6 max-w-[311px] bg-white overflow-y-auto transform transition-transform duration-300 ease-in-out md:hidden ${
          isMobileOpen ? "translate-x-0" : "-translate-x-full"
        }`
      : `relative h-full w-[311px] bg-white hidden md:flex flex-col`; // Desktop: static in layout

  return (
    <QueryContextProvider twitterId={walletAddress}>
      <div className={`${containerClasses} ${className}`}>
        <SidebarContent
          walletAddress={walletAddress}
          onNavClick={handleNavClick} // pass to NavItem
        />
      </div>
    </QueryContextProvider>
  );
}

interface SidebarContentProps {
  walletAddress: string | null;
  onNavClick?: () => void;
}

function SidebarContent({ walletAddress, onNavClick }: SidebarContentProps) {
  return (
    <div className="flex h-full flex-col px-4 py-6">
      <CompanyLogo />
      <ol className="mt-6 flex flex-col gap-2">
        <NavItem
          icon={dashbardIcon}
          onClick={onNavClick}
          title="Dashboard"
          isActive={true}
        />
      </ol>
      <div className="mt-auto mb-4 flex flex-col gap-0.5">
        <QueryCount />
        <div className="mb-4">
          <SignOut address={walletAddress} />
        </div>
      </div>
    </div>
  );
}
