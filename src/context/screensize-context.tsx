// context/ScreenSizeProvider.tsx
import { createContext, useContext, useEffect, useState } from "react";

const ScreenSizeContext = createContext<boolean>(false);

export const ScreenSizeProvider = ({ children }: { children: React.ReactNode }) => {
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 768);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <ScreenSizeContext.Provider value={isMobile}>
      {children}
    </ScreenSizeContext.Provider>
  );
};

export const useIsMobile = () => useContext(ScreenSizeContext);
