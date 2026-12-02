"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAnimate, useReducedMotion } from "framer-motion";
import { modes, type Mode } from "@/content/site";

type Ctx = { mode: Mode; switching: boolean; go: (target: Mode, hash?: string) => void };

const ModeContext = createContext<Ctx>({ mode: "pro", switching: false, go: () => {} });
export const useMode = () => useContext(ModeContext);

export const modeFromPath = (path: string): Mode => (path.startsWith("/personal") ? "personal" : "pro");

const EASE_CUT = [0.65, 0, 0.35, 1] as const;

/**
 * The "cut": a full-screen panel wipes across like a playhead, the route and colour mode change while the
 * screen is covered, then the panel wipes away. Reduced motion → a 150 ms cross-fade instead.
 */
export function ModeProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const reduce = useReducedMotion();
  const routeMode = modeFromPath(pathname);
  const [switching, setSwitching] = useState(false);
  const [target, setTarget] = useState<Mode>(routeMode);
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const waiter = useRef<((p: string) => void) | null>(null);

  // keep <html data-mode> in sync with the route (covers back/forward and plain links)
  useEffect(() => {
    if (!switching) document.documentElement.dataset.mode = routeMode;
    waiter.current?.(pathname);
  }, [pathname, routeMode, switching]);

  const go = useCallback(
    async (next: Mode, hash?: string) => {
      const href = modes[next].href + (hash ? `#${hash}` : "");
      if (switching) return;
      if (next === routeMode) {
        if (hash) document.getElementById(hash)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
        return;
      }
      setTarget(next);
      setSwitching(true);
      const el = scope.current;
      await animate(el, { visibility: "visible" }, { duration: 0 });

      if (reduce) {
        await animate(el, { opacity: [0, 1], clipPath: "inset(0 0 0 0)" }, { duration: 0.15 });
      } else {
        await animate(el, { opacity: 1, clipPath: ["inset(0 100% 0 0)", "inset(0 0% 0 0)"] }, { duration: 0.45, ease: EASE_CUT });
      }

      document.documentElement.dataset.mode = next;
      const arrived = new Promise<void>((resolve) => {
        const timeout = window.setTimeout(resolve, 2500);
        waiter.current = (p) => {
          if (modeFromPath(p) === next) {
            window.clearTimeout(timeout);
            waiter.current = null;
            resolve();
          }
        };
      });
      router.push(href, { scroll: !hash });
      await arrived;
      if (hash) {
        requestAnimationFrame(() => document.getElementById(hash)?.scrollIntoView());
      } else {
        window.scrollTo(0, 0);
      }
      document.getElementById("main")?.focus({ preventScroll: true });

      if (reduce) {
        await animate(el, { opacity: 0 }, { duration: 0.15 });
      } else {
        await animate(el, { clipPath: ["inset(0 0 0 0%)", "inset(0 0 0 100%)"] }, { duration: 0.45, ease: EASE_CUT, delay: 0.05 });
      }
      await animate(el, { visibility: "hidden" }, { duration: 0 });
      setSwitching(false);
    },
    [animate, reduce, routeMode, router, scope, switching],
  );

  return (
    <ModeContext.Provider value={{ mode: routeMode, switching, go }}>
      {children}
      <div
        ref={scope}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[90] grid place-items-center bg-ink text-paper"
        style={{ visibility: "hidden", clipPath: "inset(0 100% 0 0)" }}
      >
        <div className="t-meta flex items-center gap-3">
          <span className="inline-block size-2 rounded-full bg-tally" />
          Cut to · {modes[target].track} {modes[target].label}
        </div>
        {/* leading playhead edge */}
        <span className="absolute inset-y-0 left-0 w-[2px] bg-tally" />
        <span className="absolute inset-y-0 right-0 w-[2px] bg-tally" />
      </div>
      <p className="sr-only" aria-live="polite">
        {switching ? `Switching to ${modes[target].label}` : ""}
      </p>
    </ModeContext.Provider>
  );
}
