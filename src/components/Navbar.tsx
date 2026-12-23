import { Link, useLocation } from "@tanstack/react-router";
import { useState, useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import "./Navbar.css";

const links = [
  { to: "/", label: "INÍCIO" },
  { to: "/sobre", label: "SOBRE" },
  { to: "/servicos", label: "SERVIÇOS" },
  { to: "/plaquinhas", label: "PLAQUINHAS NFC" },
  { to: "/portfolio", label: "PORTFÓLIO" },
  { to: "/blog", label: "BLOG" },
  { to: "/contato", label: "CONTATO" },
] as const;

export function Navbar() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  const isActive = (to: string) =>
    to === "/" ? pathname === "/" : pathname === to || pathname.startsWith(to + "/");

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    const media = window.matchMedia("(min-width: 1200px)");
    const onResize = () => { if (media.matches) setOpen(false); };
    media.addEventListener("change", onResize);
    return () => media.removeEventListener("change", onResize);
  }, []);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onOutside = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onOutside);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onOutside);
    };
  }, [open]);

  return (
    <>
      {open && <div className="rdx-nav-backdrop" aria-hidden="true" onClick={() => setOpen(false)} />}
      <header ref={headerRef} className="rdx-navbar">
        <div className="rdx-nav-inner">
          <Link to="/" className="rdx-nav-brand" onClick={() => setOpen(false)}>
            ReisDev<span>X</span>
          </Link>
          <nav className="rdx-nav-desktop" aria-label="Navegação principal">
            {links.map((l) => (
              <Link key={l.to} to={l.to} className="rdx-nav-link" aria-current={isActive(l.to) ? "page" : undefined}>
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="rdx-nav-actions">
            <ThemeToggle />
            <Link to="/contato" className="rdx-nav-cta rdx-nav-desktop-cta">ORÇAMENTO</Link>
            <button ref={buttonRef} type="button" className="rdx-nav-menu-toggle" aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} aria-controls="rdx-mobile-menu" onClick={() => setOpen(v => !v)}>
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
        {open && (
          <div id="rdx-mobile-menu" className="rdx-nav-panel">
            <div className="rdx-nav-panel-brand">
              <Link to="/" className="rdx-nav-brand" onClick={() => setOpen(false)}>ReisDev<span>X</span></Link>
            </div>
            <nav className="rdx-nav-mobile" aria-label="Navegação para celular e tablet">
              {links.map(l => (
                <Link key={l.to} to={l.to} className="rdx-nav-link" aria-current={isActive(l.to) ? "page" : undefined} onClick={() => setOpen(false)}>{l.label}</Link>
              ))}
              <Link to="/contato" className="rdx-nav-cta" onClick={() => setOpen(false)}>ORÇAMENTO</Link>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
