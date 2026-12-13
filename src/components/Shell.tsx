import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { CursorDot } from "./CursorDot";
import { useLocation } from "@tanstack/react-router";
import { useEffect } from "react";
import "../interior-redesign.css";

export function Shell({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  const page = pathname.replace(/\/+$/, "") || "/";
  const isHome = page === "/";
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname]);
  return (
    <div data-page={page} className={`min-h-screen flex flex-col pt-20 bg-background selection:bg-[var(--primary)]/30 selection:text-[var(--accent)] overflow-x-hidden${isHome ? "" : " reisdevx-interior"}`}>
      <CursorDot />
      <Navbar />
      <main className="flex-1 overflow-x-hidden">{children}</main>
      <Footer />
    </div>
  );
}
