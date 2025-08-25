import { useEffect, useState } from "react";

function getMsToMidnightUTC() {
  const now = new Date();

  // Current UTC time in milliseconds
  const utcNow = Date.now();

  // Create new Date object set to the next UTC midnight
  const midnightUTC = new Date(now);
  midnightUTC.setUTCHours(24, 0, 0, 0); // sets to next UTC midnight

  return midnightUTC.getTime() - utcNow;
}

export function useResetCountdown() {
  const [msLeft, setMsLeft] = useState(getMsToMidnightUTC());

  useEffect(() => {
    const interval = setInterval(() => {
      setMsLeft(getMsToMidnightUTC());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const hours = Math.floor(msLeft / (1000 * 60 * 60));
  const minutes = Math.floor((msLeft / (1000 * 60)) % 60);
  const seconds = Math.floor((msLeft / 1000) % 60);

  return `${hours.toString().padStart(2, "0")}:${minutes
    .toString()
    .padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
}
