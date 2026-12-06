import { useEffect } from "react";

const STORAGE_KEY = "notfc2:lastActiveAt";
const STALE_THRESHOLD_MS = 24 * 60 * 60 * 1000; // 24 hours

function readLastActiveAt() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? Number(raw) : NaN;
    return Number.isFinite(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function writeLastActiveAt(timestamp = Date.now()) {
  try {
    localStorage.setItem(STORAGE_KEY, String(timestamp));
  } catch {
    // localStorage unavailable — the check just won't persist across tab
    // suspensions; nothing else to do about it.
  }
}

/**
 * Reloads the page once the user returns to a tab that's been backgrounded
 * for 24+ hours.
 *
 * This is driven by a timestamp in localStorage rather than a plain JS
 * timer (setTimeout/setInterval), because mobile browsers routinely
 * suspend backgrounded tabs — any in-memory timer stops running the moment
 * that happens, so it can never actually measure "24 hours in the
 * background". A stamped timestamp survives suspension since it's read
 * fresh whenever the tab becomes visible again, so the 24-hour window is
 * measured against real elapsed time, not JS execution time.
 *
 * The timestamp represents "the last time this tab was known to be the
 * one in front of the user" — it's stamped right as the tab is about to
 * be hidden (backgrounded/switched away from), and again whenever it
 * becomes visible without triggering a refresh. A brand new tab/page load
 * never has a stale timestamp to compare against yet, so it's never
 * force-reloaded — it's already showing fresh content.
 */
export function useStaleTabRefresh() {
  useEffect(() => {
    // Fresh load: nothing stored yet, or nothing to compare against —
    // just record "active now" so future background→foreground cycles
    // have a starting point. The page is already fresh, so no reload here.
    if (readLastActiveAt() === null) {
      writeLastActiveAt();
    }

    function checkAndMaybeRefresh() {
      const lastActiveAt = readLastActiveAt();
      if (lastActiveAt !== null && Date.now() - lastActiveAt >= STALE_THRESHOLD_MS) {
        window.location.reload();
        return;
      }
      writeLastActiveAt();
    }

    function handleVisibilityChange() {
      if (document.visibilityState === "hidden") {
        // Last moment we know the tab was actually in front of the user.
        writeLastActiveAt();
        return;
      }
      checkAndMaybeRefresh();
    }

    function handlePageShow(event) {
      // Some mobile browsers restore a backgrounded tab from a
      // back/forward-style cache (bfcache) rather than firing a normal
      // visibilitychange — `persisted` is the signal for that case.
      if (event.persisted) {
        checkAndMaybeRefresh();
      }
    }

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("pageshow", handlePageShow);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("pageshow", handlePageShow);
    };
  }, []);
}
