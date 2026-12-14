"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type MutableRefObject,
  type ReactNode,
} from "react";

export type CursorState = "default" | "link" | "image" | "drag" | "hidden";

interface AtelierContextValue {
  cursorState: CursorState;
  setCursorState: (state: CursorState) => void;
  isDarkSection: boolean;
  setDarkActive: (sectionId: string, active: boolean) => void;
  activeSection: string;
  setActiveSection: (sectionId: string) => void;
  preloaderDone: boolean;
  completePreloader: () => void;
  scrollVelocityRef: MutableRefObject<number>;
}

const AtelierContext = createContext<AtelierContextValue | null>(null);

export function AtelierProvider({ children }: { children: ReactNode }) {
  const [cursorState, setCursorState] = useState<CursorState>("default");
  const [darkSections, setDarkSections] = useState<Record<string, boolean>>({});
  const [activeSection, setActiveSection] = useState<string>("top");
  const [preloaderDone, setPreloaderDone] = useState<boolean>(false);
  const scrollVelocityRef = useRef<number>(0);

  useEffect(() => {
    try {
      if (sessionStorage.getItem("mathewos_atelier_intro_seen") === "1") {
        setPreloaderDone(true);
      }
    } catch {
      setPreloaderDone(true);
    }
  }, []);

  const completePreloader = useCallback(() => {
    try {
      sessionStorage.setItem("mathewos_atelier_intro_seen", "1");
    } catch {
      // Ignore storage errors in restricted environments
    }
    setPreloaderDone(true);
  }, []);

  const setDarkActive = useCallback((sectionId: string, active: boolean) => {
    setDarkSections((prev) => {
      if (Boolean(prev[sectionId]) === active) return prev;
      return { ...prev, [sectionId]: active };
    });
  }, []);

  const isDarkSection = Object.values(darkSections).some(Boolean);

  return (
    <AtelierContext.Provider
      value={{
        cursorState,
        setCursorState,
        isDarkSection,
        setDarkActive,
        activeSection,
        setActiveSection,
        preloaderDone,
        completePreloader,
        scrollVelocityRef,
      }}
    >
      {children}
    </AtelierContext.Provider>
  );
}

export function useAtelier() {
  const ctx = useContext(AtelierContext);
  if (!ctx) {
    throw new Error("useAtelier must be used inside AtelierProvider");
  }
  return ctx;
}
