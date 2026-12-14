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
import { SECTION_THEMES } from "@/sections.theme";

export type CursorState = "default" | "link" | "image" | "drag" | "hidden";

interface AtelierContextValue {
  cursorState: CursorState;
  setCursorState: (state: CursorState) => void;
  cursorColor: string | null;
  setCursorColor: (color: string | null) => void;
  activeSection: string;
  setActiveSection: (sectionId: string) => void;
  isDarkSection: boolean;
  activeAccent: string;
  preloaderDone: boolean;
  completePreloader: () => void;
  scrollVelocityRef: MutableRefObject<number>;
}

const AtelierContext = createContext<AtelierContextValue | null>(null);

export function AtelierProvider({ children }: { children: ReactNode }) {
  const [cursorState, setCursorState] = useState<CursorState>("default");
  const [cursorColor, setCursorColor] = useState<string | null>(null);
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

  const activeTheme = SECTION_THEMES[activeSection] ?? SECTION_THEMES.top;

  // Apply section CSS variables smoothly on <body> as the user scrolls
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--bg", activeTheme.bg);
    root.style.setProperty("--fg", activeTheme.fg);
    root.style.setProperty("--muted", activeTheme.muted);
    root.style.setProperty("--line", activeTheme.line);
    root.style.setProperty("--surface", activeTheme.surface);
    root.style.setProperty("--accent", activeTheme.accent);
  }, [activeTheme]);

  const completePreloader = useCallback(() => {
    try {
      sessionStorage.setItem("mathewos_atelier_intro_seen", "1");
    } catch {
      // Ignore storage errors
    }
    setPreloaderDone(true);
  }, []);

  return (
    <AtelierContext.Provider
      value={{
        cursorState,
        setCursorState,
        cursorColor,
        setCursorColor,
        activeSection,
        setActiveSection,
        isDarkSection: activeTheme.isDark,
        activeAccent: activeTheme.accent,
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
