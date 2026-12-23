import { Children, useEffect, useRef, type CSSProperties } from "react";

type RevealElement = HTMLDivElement;

function useScrollVisibility(ref: { current: RevealElement | null }, once: boolean) {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const setVisible = () => {
      element.dataset.rdxReveal = "visible";
    };

    // Server-rendered content remains visible unless motion enhancement is ready.
    if (motionPreference.matches || !("IntersectionObserver" in window)) {
      setVisible();
      element.dataset.rdxMotionArmed = "false";
      return;
    }

    let disposed = false;
    let armed = false;
    let queuedReveal = false;
    let armFrame = 0;
    let revealFrame = 0;
    let observer: IntersectionObserver | undefined;

    const isInView = () => {
      const rect = element.getBoundingClientRect();
      return rect.top < window.innerHeight * 0.9 && rect.bottom > 0;
    };

    const initiallyVisible = isInView();
    element.dataset.rdxReveal = "pending";
    element.dataset.rdxMotionArmed = "false";

    const reveal = () => {
      if (disposed) return;
      if (!armed) {
        queuedReveal = true;
        return;
      }
      setVisible();
      if (once) observer?.unobserve(element);
    };

    observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry || disposed) return;
        if (entry.isIntersecting) {
          reveal();
        } else if (!once && armed) {
          element.dataset.rdxReveal = "pending";
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
    );

    if (!initiallyVisible || !once) observer.observe(element);

    // Arm transitions only after the hidden starting state has been committed.
    // The second frame begins the reveal; this prevents a visible-to-hidden flash.
    armFrame = window.requestAnimationFrame(() => {
      if (disposed) return;
      armed = true;
      element.dataset.rdxMotionArmed = "true";
      if (initiallyVisible || queuedReveal) {
        revealFrame = window.requestAnimationFrame(reveal);
      }
    });

    const handleMotionPreference = (event: MediaQueryListEvent) => {
      if (!event.matches) return;
      observer?.disconnect();
      armed = false;
      element.dataset.rdxMotionArmed = "false";
      setVisible();
    };

    motionPreference.addEventListener("change", handleMotionPreference);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(armFrame);
      window.cancelAnimationFrame(revealFrame);
      observer?.disconnect();
      motionPreference.removeEventListener("change", handleMotionPreference);
    };
  }, [once, ref]);
}

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  distance?: number;
  once?: boolean;
}

export function ScrollReveal({
  children,
  className = "",
  delay = 0,
  duration = 520,
  distance = 18,
  once = true,
}: ScrollRevealProps) {
  const ref = useRef<RevealElement>(null);
  useScrollVisibility(ref, once);

  const style = {
    "--rdx-reveal-delay": `${Math.max(0, delay)}ms`,
    "--rdx-reveal-duration": `${Math.max(120, duration)}ms`,
    "--rdx-reveal-distance": `${Math.max(0, distance)}px`,
  } as CSSProperties;

  return (
    <div
      ref={ref}
      data-rdx-reveal="visible"
      data-rdx-motion-armed="false"
      className={["rdx-motion-reveal w-full min-w-0 max-w-full", className].filter(Boolean).join(" ")}
      style={style}
    >
      {children}
    </div>
  );
}

interface StaggerRevealProps {
  children: React.ReactNode;
  className?: string;
  itemClassName?: string;
  staggerDelay?: number;
  baseDelay?: number;
  duration?: number;
  distance?: number;
  once?: boolean;
}

export function StaggerReveal({
  children,
  className = "",
  itemClassName = "",
  staggerDelay = 64,
  baseDelay = 0,
  duration = 480,
  distance = 16,
  once = true,
}: StaggerRevealProps) {
  const ref = useRef<RevealElement>(null);
  useScrollVisibility(ref, once);
  const items = Children.toArray(children);

  return (
    <div
      ref={ref}
      data-rdx-reveal="visible"
      data-rdx-motion-armed="false"
      className={["rdx-motion-stagger w-full min-w-0 max-w-full", className].filter(Boolean).join(" ")}
    >
      {items.map((child, index) => {
        const delay = Math.min(Math.max(0, baseDelay + index * staggerDelay), 420);
        const style = {
          "--rdx-reveal-delay": `${delay}ms`,
          "--rdx-reveal-duration": `${Math.max(120, duration)}ms`,
          "--rdx-reveal-distance": `${Math.max(0, distance)}px`,
        } as CSSProperties;

        return (
          <div
            key={index}
            className={["rdx-motion-item w-full min-w-0 max-w-full", itemClassName].filter(Boolean).join(" ")}
            style={style}
          >
            {child}
          </div>
        );
      })}
    </div>
  );
}
