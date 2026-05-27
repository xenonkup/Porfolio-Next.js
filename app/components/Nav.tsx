"use client";

import { useState, useEffect } from "react";
import ThemeToggle from "./ThemeToggle";

const links = [
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      document.body.classList.add("menu-open");
    } else {
      document.body.style.overflow = "";
      document.body.classList.remove("menu-open");
    }
    return () => {
      document.body.style.overflow = "";
      document.body.classList.remove("menu-open");
    };
  }, [open]);

  const handleLinkClick = (href: string) => {
    setOpen(false);
    setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }, 320);
  };

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12 md:py-5"
        style={{
          borderBottom: "1px solid var(--border)",
          background: "var(--nav-bg)",
          backdropFilter: "blur(12px)",
        }}
      >
        {/* Logo */}
        <span className="text-lg" style={{ fontFamily: "var(--font-dm-serif)", color: "var(--white)" }}>
          Korakot Jorralee
        </span>

        {/* Desktop links */}
        <ul className="hidden md:flex gap-10 list-none">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-xs uppercase tracking-widest transition-colors duration-200"
                style={{ color: "var(--text-2)", textDecoration: "none" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--white)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-2)")}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop right */}
        <div className="hidden md:flex items-center gap-4">
          <div
            className="flex items-center gap-2 text-xs tracking-widest uppercase"
            style={{ color: "var(--text-3)" }}
          >
            <span className="status-dot" />
            Available for work
          </div>
          <ThemeToggle />
        </div>

        {/* Hamburger + toggle on mobile */}
        <div className="flex md:hidden items-center gap-3">
          <ThemeToggle />
          <button
            onClick={() => setOpen((v) => !v)}
            className="flex flex-col justify-center items-center gap-1.5 w-8 h-8"
            aria-label="Toggle menu"
          >
            <span
              className="block h-px w-6 transition-all duration-300 origin-center"
              style={{ background: "var(--text-2)", transform: open ? "translateY(6px) rotate(45deg)" : "none" }}
            />
            <span
              className="block h-px w-6 transition-all duration-300"
              style={{ background: "var(--text-2)", opacity: open ? 0 : 1 }}
            />
            <span
              className="block h-px w-6 transition-all duration-300 origin-center"
              style={{ background: "var(--text-2)", transform: open ? "translateY(-6px) rotate(-45deg)" : "none" }}
            />
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      <div
        className="fixed inset-0 z-40 md:hidden flex flex-col justify-center px-8"
        style={{
          background: "var(--bg)",
          backdropFilter: "blur(16px)",
          opacity: open ? 1 : 0,
          pointerEvents: open ? "auto" : "none",
          transition: "opacity 0.3s ease",
        }}
      >
        <ul className="flex flex-col gap-8 list-none">
          {links.map((l, i) => (
            <li
              key={l.href}
              style={{
                transform: open ? "translateY(0)" : "translateY(16px)",
                opacity: open ? 1 : 0,
                transition: `transform 0.4s ease ${i * 0.07}s, opacity 0.4s ease ${i * 0.07}s`,
              }}
            >
              <a
                href={l.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(l.href);
                }}
                className="block text-3xl tracking-widest uppercase"
                style={{
                  fontFamily: "var(--font-dm-serif)",
                  color: "var(--text-2)",
                  textDecoration: "none",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--white)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-2)")}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div
          className="mt-16 flex items-center gap-2 text-xs tracking-widest uppercase"
          style={{
            color: "var(--text-3)",
            opacity: open ? 1 : 0,
            transition: "opacity 0.4s ease 0.3s",
          }}
        >
          <span className="status-dot" />
          Available for work
        </div>
      </div>
    </>
  );
}
