import { Children, useEffect, useRef, useState } from "react";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  distance?: number;
  once?: boolean;
}

function useRevealObserver(
  element: HTMLElement | null,
  onChange: (visible: boolean) => void,
  once: boolean,
) {
  useEffect(() => {
    if (!element) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches || !("IntersectionObserver" in window)) {
      onChange(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          onChange(true);
          if (once) observer.unobserve(element);
        } else if (!once) {
          onChange(false);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [element, once, onChange]);
}

export function ScrollReveal({
  children,
  className = "",
  delay = 0,
  duration = 700,
  distance = 28,
  once = true,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches || !("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (once) observer.unobserve(element);
        } else if (!once) {
          setVisible(false);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [once]);

  const style: React.CSSProperties = {
    opacity: visible ? 1 : 0,
    transform: visible ? "translate3d(0, 0, 0)" : `translate3d(0, ${distance}px, 0)`,
    transition: `opacity ${duration}ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, transform ${duration}ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
    willChange: visible ? "auto" : "opacity, transform",
  };

  return (
    <div ref={ref} className={["min-w-0 max-w-full", className].filter(Boolean).join(" ")} style={style}>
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
}

export function StaggerReveal({
  children,
  className = "",
  itemClassName = "",
  staggerDelay = 70,
  baseDelay = 0,
  duration = 600,
  distance = 24,
}: StaggerRevealProps) {
  const [visible, setVisible] = useState(false);
  const firstRef = useRef<HTMLDivElement | null>(null);
  const items = Children.toArray(children);

  useEffect(() => {
    const element = firstRef.current;
    if (!element) {
      setVisible(true);
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches || !("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(element);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const wrapped = (
    <>
      {items.map((child, index) => (
        <div
          key={child && typeof child === "object" && "key" in child && child.key ? child.key : index}
          ref={index === 0 ? firstRef : undefined}
          className={["min-w-0 max-w-full", itemClassName].filter(Boolean).join(" ")}
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translate3d(0, 0, 0)" : `translate3d(0, ${distance}px, 0)`,
            transition: `opacity ${duration}ms cubic-bezier(0.22, 1, 0.36, 1) ${baseDelay + index * staggerDelay}ms, transform ${duration}ms cubic-bezier(0.22, 1, 0.36, 1) ${baseDelay + index * staggerDelay}ms`,
            willChange: visible ? "auto" : "opacity, transform",
          }}
        >
          {child}
        </div>
      ))}
    </>
  );

  return className ? (
    <div className={["min-w-0 max-w-full", className].filter(Boolean).join(" ")}>{wrapped}</div>
  ) : (
    wrapped
  );
}
