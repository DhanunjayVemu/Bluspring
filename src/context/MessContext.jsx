import { createContext, useContext, useState } from "react";
import { MESS_KEYS } from "../data/messes";
import MessPickerModal from "../components/MessPickerModal";

const STORAGE_KEY = "bluspring:defaultMess";

// Reads whatever key was last saved, with no validation against the
// current MESS_KEYS list. A menu update that renames, reorders, or
// replaces a mess must NEVER be treated as "the user hasn't chosen yet" —
// that would bring the first-visit picker back for everyone. Validation
// against the live list only happens where a key is actually used to look
// something up (falling back gracefully there instead).
function readRawStoredMess() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

// The mess to actually use for `data`/`activeMess` lookups right now — the
// stored key if it still exists in today's menu list, otherwise the first
// available mess. This is purely a display fallback and never affects
// whether the picker shows.
function resolveMess(rawStored) {
  return MESS_KEYS.includes(rawStored) ? rawStored : MESS_KEYS[0];
}

const MessContext = createContext(null);

export function MessProvider({ children }) {
  const [rawStored, setRawStored] = useState(() => readRawStoredMess());

  const defaultMess = rawStored !== null ? resolveMess(rawStored) : null;
  const [activeMess, setActiveMessState] = useState(() => resolveMess(readRawStoredMess()));

  // Only shown once, ever — the moment any value has been saved, this stays
  // false for good, even if that saved mess later gets renamed or removed
  // from the menu.
  const [showFirstVisitPicker, setShowFirstVisitPicker] = useState(() => readRawStoredMess() === null);

  function persistDefault(mess) {
    setRawStored(mess);
    try {
      localStorage.setItem(STORAGE_KEY, mess);
    } catch {
      // localStorage unavailable — default just won't persist across visits.
    }
  }

  // Switching to a different mess just changes what's being viewed — it
  // never prompts and never touches the saved default.
  function selectMess(mess) {
    setActiveMessState(mess);
    if (rawStored === null) {
      persistDefault(mess);
    }
  }

  function confirmFirstVisit(mess) {
    setActiveMessState(mess);
    persistDefault(mess);
    setShowFirstVisitPicker(false);
  }

  // Explicit action from the "Set default" button — makes the currently
  // viewed mess the new default.
  function setAsDefault() {
    persistDefault(activeMess);
  }

  return (
    <MessContext.Provider value={{ activeMess, selectMess, defaultMess, setAsDefault }}>
      {children}
      {showFirstVisitPicker && <MessPickerModal onSelect={confirmFirstVisit} />}
    </MessContext.Provider>
  );
}

export function useMess() {
  const ctx = useContext(MessContext);
  if (!ctx) throw new Error("useMess must be used within a MessProvider");
  return ctx;
}
