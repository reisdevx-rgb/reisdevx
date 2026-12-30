import { Children, useEffect, useRef, type CSSProperties } from "react";

type RevealElement = HTMLDivElement;

function useScrollVisibility(ref: React.RefObject<RevealElement | null>, once: boolean) {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    // The server sends the element as "pending"; the stylesheet keeps it hidden
    // (only when scripts run) until it enters the screen, then it eases in.
    element.dataset.rdxMotionReady = "true";

    if (!("IntersectionObserver" in window)) {
      element.dataset.rdxReveal = "visible";
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (entry.isIntersecting) {
          element.dataset.rdxReveal = "visible";
          if (once) observer.unobserve(element);
        } else if (!once) {
          element.dataset.rdxReveal = "pending";
        }
      },
      // Trigger once the section is properly on screen, so the glide is seen
      // from its start instead of finishing while the visitor is still scrolling
      // towards it.
      { threshold: 0, rootMargin: "0px 0px -14% 0px" },
    );
    observer.observe(element);

    return () => observer.disconnect();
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
  duration = 900,
  distance = 24,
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
      data-rdx-reveal="pending"
      data-rdx-motion-ready="false"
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
  staggerDelay = 110,
  baseDelay = 0,
  duration = 820,
  distance = 22,
  once = true,
}: StaggerRevealProps) {
  const ref = useRef<RevealElement>(null);
  useScrollVisibility(ref, once);
  const items = Children.toArray(children);

  return (
    <div
      ref={ref}
      data-rdx-reveal="pending"
      data-rdx-motion-ready="false"
      className={["rdx-motion-stagger w-full min-w-0 max-w-full", className].filter(Boolean).join(" ")}
    >
      {items.map((child, index) => {
        const delay = Math.min(Math.max(0, baseDelay + index * staggerDelay), 630);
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
