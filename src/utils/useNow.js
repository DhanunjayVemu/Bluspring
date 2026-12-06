import { useEffect, useState } from "react";

/**
 * Returns the current Date, refreshed on an interval.
 * Keeps the date heading and "now serving" highlight correct even if
 * the page is left open across a meal window or past midnight.
 */
export function useNow(intervalMs = 30000) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);

  return now;
}
