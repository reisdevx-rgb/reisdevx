import { Children, useEffect, useRef, useState } from "react";

interface RevealOptions {
  once: boolean;
}

function useScrollVisibility<T extends HTMLElement>({ once }: RevealOptions) {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionPreference.matches) {
      setVisible(true);
      return;
    }

    let frame = 0;
    let fallback: number | undefined;
    let observer: IntersectionObserver | undefined;
    let disposed = false;

    const isInView = () => {
      const rect = element.getBoundingClientRect();
      return rect.top < window.innerHeight * 0.9 && rect.bottom > 0;
    };

    const reveal = () => {
      if (!disposed) setVisible(true);
      if (once) {
        observer?.unobserve(element);
        window.removeEventListener("scroll", checkPosition);
        document.removeEventListener("scroll", checkPosition, true);
      }
    };

    const checkPosition = () => {
      if (isInView()) reveal();
      else if (!once && !disposed) setVisible(false);
    };

    // Animate the first viewport too; previously it was explicitly skipped.
    if (isInView()) {
      frame = window.requestAnimationFrame(reveal);
    } else if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) reveal();
          else if (!once && !disposed) setVisible(false);
        },
        { threshold: 0.06, rootMargin: "0px 0px -8% 0px" },
      );
      observer.observe(element);
    }

    // Scroll/resize fallback also covers browsers or previews where IO is unreliable.
    window.addEventListener("scroll", checkPosition, { passive: true });
    document.addEventListener("scroll", checkPosition, { passive: true, capture: true });
    window.addEventListener("resize", checkPosition, { passive: true });

    // Never leave a section hidden forever if an observer callback is interrupted.
    fallback = window.setTimeout(reveal, 5000);

    return () => {
      disposed = true;
      if (frame) window.cancelAnimationFrame(frame);
      if (fallback !== undefined) window.clearTimeout(fallback);
      observer?.disconnect();
      window.removeEventListener("scroll", checkPosition);
      document.removeEventListener("scroll", checkPosition, true);
      window.removeEventListener("resize", checkPosition);
    };
  }, [once]);

  return { ref, visible };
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
  duration = 700,
  distance = 28,
  once = true,
}: ScrollRevealProps) {
  const { ref, visible } = useScrollVisibility<HTMLDivElement>({ once });
  const style: React.CSSProperties = {
    opacity: visible ? 1 : 0,
    transform: visible ? "none" : `translate3d(0, ${distance}px, 0)`,
    transition: `opacity ${duration}ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, transform ${duration}ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
    willChange: visible ? "auto" : "opacity, transform",
  };

  return (
    <div ref={ref} className={["w-full min-w-0 max-w-full", className].filter(Boolean).join(" ")} style={style}>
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
  staggerDelay = 100,
  baseDelay = 0,
  duration = 600,
  distance = 24,
  once = true,
}: StaggerRevealProps) {
  const { ref, visible } = useScrollVisibility<HTMLDivElement>({ once });
  const items = Children.toArray(children);

  return (
    <div ref={ref} className={["w-full min-w-0 max-w-full", className].filter(Boolean).join(" ")}>
      {items.map((child, index) => (
        <div
          key={index}
          className={["w-full min-w-0 max-w-full", itemClassName].filter(Boolean).join(" ")}
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "none" : `translate3d(0, ${distance}px, 0)`,
            transition: `opacity ${duration}ms cubic-bezier(0.22, 1, 0.36, 1) ${baseDelay + index * staggerDelay}ms, transform ${duration}ms cubic-bezier(0.22, 1, 0.36, 1) ${baseDelay + index * staggerDelay}ms`,
            willChange: visible ? "auto" : "opacity, transform",
          }}
        >
          {child}
        </div>
      ))}
    </div>
  );
}
