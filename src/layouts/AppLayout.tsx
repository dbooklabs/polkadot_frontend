// src/layouts/AppLayout.tsx
import { useIsMobile } from "../context/screensize-context";
import AppLayoutMobile from "./AppLayoutMobile";
import AppLayoutDesktop from "./AppLayoutDesktop";
import OfflineToast from "../components/ui/OfflineToast";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const isMobile = useIsMobile();


  return isMobile ? (
    <AppLayoutMobile>
      <OfflineToast />
      {children}
    </AppLayoutMobile>
  ) : (
    <AppLayoutDesktop>
      <OfflineToast />
      {children}
    </AppLayoutDesktop>
  );
}
