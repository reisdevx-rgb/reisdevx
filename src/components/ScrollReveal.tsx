import { Children, useEffect, useRef, type CSSProperties } from "react";

type RevealElement = HTMLDivElement;

function useScrollVisibility(ref: React.RefObject<RevealElement | null>, once: boolean) {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const setVisible = () => {
      element.dataset.rdxReveal = "visible";
    };

    // Progressive enhancement: content is visible in the server-rendered HTML.
    // Browsers without IntersectionObserver and reduced-motion users keep it visible.
    if (motionPreference.matches || !("IntersectionObserver" in window)) {
      setVisible();
      element.dataset.rdxMotionReady = "false";
      return;
    }

    let disposed = false;
    let readyFrame = 0;
    let revealFrame = 0;
    let deferredRevealFrame = 0;
    let observer: IntersectionObserver | undefined;

    const isInitiallyVisible = () => {
      const rect = element.getBoundingClientRect();
      return rect.top < window.innerHeight * 0.9 && rect.bottom > 0;
    };

    const initiallyVisible = isInitiallyVisible();
    element.dataset.rdxReveal = "pending";
    element.dataset.rdxMotionReady = "false";

    const reveal = () => {
      if (disposed) return;
      setVisible();
      if (once) observer?.unobserve(element);
    };

    // Set the hidden starting state before enabling transitions. This avoids
    // animating content out of view during hydration, while still animating
    // the first viewport once React has mounted.
    readyFrame = window.requestAnimationFrame(() => {
      if (disposed) return;
      element.dataset.rdxMotionReady = "true";
      if (initiallyVisible) {
        revealFrame = window.requestAnimationFrame(reveal);
      }
    });

    if (!initiallyVisible || !once) {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry || disposed) return;

          if (entry.isIntersecting) {
            if (element.dataset.rdxMotionReady === "true") {
              reveal();
            } else {
              deferredRevealFrame = window.requestAnimationFrame(reveal);
            }
          } else if (!once && element.dataset.rdxMotionReady === "true") {
            element.dataset.rdxReveal = "pending";
          }
        },
        { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
      );
      observer.observe(element);
    }

    const handleMotionPreference = (event: MediaQueryListEvent) => {
      if (!event.matches) return;
      observer?.disconnect();
      setVisible();
      element.dataset.rdxMotionReady = "false";
    };

    motionPreference.addEventListener("change", handleMotionPreference);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(readyFrame);
      window.cancelAnimationFrame(revealFrame);
      window.cancelAnimationFrame(deferredRevealFrame);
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
      data-rdx-motion-ready="false"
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
