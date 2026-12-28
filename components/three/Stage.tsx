"use client";
import dynamic from "next/dynamic";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import type { ArtKind } from "@/components/Art";
import { useShop } from "@/components/ShopProvider";
import { pointer } from "@/lib/pointer";

export type SceneProps = { light: boolean; moving: boolean; onReady: () => void; kinds?: ArtKind[]; active?: number };

const scenes = {
  hero: dynamic(() => import("./HeroScene"), { ssr: false }),
  showcase: dynamic(() => import("./ShowcaseScene"), { ssr: false }),
};

class Guard extends Component<{ children: ReactNode; onFail: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFail();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function hasWebGL() {
  try {
    const gl = document.createElement("canvas").getContext("webgl2");
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return Boolean(gl);
  } catch {
    return false;
  }
}

type Props = { scene: keyof typeof scenes; className?: string; fallback: ReactNode; kinds?: ArtKind[]; active?: number };

/** Holds a 3D scene: starts it near the screen, pauses it off screen, and shows the drawing when 3D can't run. */
export function Stage({ scene, className = "", fallback, kinds, active }: Props) {
  const { t } = useShop();
  const box = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<{ light: boolean; still: boolean } | null>(null);
  const [state, setState] = useState<"loading" | "ready" | "failed">("loading");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const move = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = 1 - (e.clientY / window.innerHeight) * 2;
    };
    if (!still) window.addEventListener("pointermove", move, { passive: true });
    let started = false;
    const watch = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
      if (!entry.isIntersecting || started) return;
      started = true;
      if (hasWebGL()) setMode({ light: matchMedia("(max-width: 860px)").matches, still });
      else setState("failed");
    }, { rootMargin: "120px" });
    if (box.current) watch.observe(box.current);
    return () => {
      watch.disconnect();
      window.removeEventListener("pointermove", move);
    };
  }, []);

  const Scene = scenes[scene];
  return (
    <div ref={box} aria-hidden="true" className={`pointer-events-none ${className}`}>
      {state === "failed" && fallback}
      {state === "loading" && <p className="absolute inset-x-0 bottom-16 text-center font-display text-lg text-soft">{t("loading_message")}</p>}
      {mode && state !== "failed" && (
        <div className={`size-full transition-opacity duration-700 ${state === "ready" ? "" : "opacity-0"}`}>
          <Guard onFail={() => setState("failed")}>
            <Scene light={mode.light} moving={visible && !mode.still} onReady={() => setState("ready")} kinds={kinds} active={active} />
          </Guard>
        </div>
      )}
    </div>
  );
}
