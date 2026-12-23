import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { CursorDot } from "./CursorDot";
import { useLocation } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import "../interior-redesign.css";

export function Shell({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  const page = pathname.replace(/\/+$/, "") || "/";
  const isHome = page === "/";
  const motionRoot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname]);

  useEffect(() => {
    const main = motionRoot.current?.querySelector<HTMLElement>("main");
    if (!main) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    main.classList.remove("rdx-page-enter");
    if (reducedMotion) return;

    const frame = window.requestAnimationFrame(() => {
      main.classList.add("rdx-page-enter");
    });

    return () => {
      window.cancelAnimationFrame(frame);
      main.classList.remove("rdx-page-enter");
    };
  }, [pathname]);

  return (
    <div
      ref={motionRoot}
      data-page={page}
      className={`min-h-screen flex flex-col pt-20 bg-background selection:bg-[var(--primary)]/30 selection:text-[var(--accent)] overflow-x-clip${isHome ? "" : " reisdevx-interior"}`}
    >
      <CursorDot />
      <Navbar />
      <main className="flex-1 overflow-x-clip">{children}</main>
      <Footer />
    </div>
  );
}
