import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { CursorDot } from "./CursorDot";
import { useLocation } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import "../interior-redesign.css";

export function Shell({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  const page = pathname.replace(/\\/+$/, "") || "/";
  const isHome = page === "/";
  const motionRoot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname]);

  // Activate real scroll-triggered reveals after each client-side route change.
  useEffect(() => {
    const main = motionRoot.current?.querySelector<HTMLElement>("main");
    if (!main) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    main.classList.remove("rdx-page-enter");
    void main.offsetWidth;
    if (!reducedMotion) main.classList.add("rdx-page-enter");

    const targets = Array.from(
      main.querySelectorAll<HTMLElement>(
        "section:not(:has(.rdxp)):not(:has(.nfc-track)), article"
      )
    );

    if (reducedMotion || !("IntersectionObserver" in window)) {
      targets.forEach((target) => target.classList.remove("rdx-reveal-pending", "rdx-reveal-visible"));
      return () => main.classList.remove("rdx-page-enter");
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const target = entry.target as HTMLElement;
          target.classList.add("rdx-reveal-visible");
          target.classList.remove("rdx-reveal-pending");
          observer.unobserve(target);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -7% 0px" }
    );

    targets.forEach((target) => {
      target.classList.remove("rdx-reveal-visible");
      target.classList.add("rdx-reveal-pending");
      observer.observe(target);
    });

    return () => {
      observer.disconnect();
      targets.forEach((target) => target.classList.remove("rdx-reveal-pending", "rdx-reveal-visible"));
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
