// src/components/ui/OfflineToast.tsx
import { useNetworkStatus } from "@/hooks/useNetworkStatus";
import { useEffect, useState } from "react";

export default function OfflineToast() {
  const isOnline = useNetworkStatus();
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!isOnline) {
      setShow(true);
    } else {
      // fade out after 1s when back online
      const timeout = setTimeout(() => setShow(false), 1000);
      return () => clearTimeout(timeout);
    }
  }, [isOnline]);

  if (!show) return null;

  return (
    <div className="fixed bottom-4 left-1/2 z-50 w-fit -translate-x-1/2 rounded-md bg-yellow-100 px-4 py-2 text-sm text-yellow-800 shadow-md transition-opacity duration-300">
      {isOnline ? "Reconnected" : "You’re offline"}
    </div>
  );
}
