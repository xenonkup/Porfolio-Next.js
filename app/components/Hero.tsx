"use client";

import Link from "next/link";
import { Mail, Code2, MapPin, GraduationCap, Layers } from "lucide-react";

export default function Hero() {
  return (
    <section
      className="min-h-screen grid grid-cols-1 md:grid-cols-2 pt-16 md:pt-20"
      style={{ borderBottom: "1px solid var(--border)" }}
    >
      {/* Left */}
      <div
        className="flex flex-col justify-center px-6 py-16 md:px-12 md:py-20 fade-in"
        style={{ borderRight: "1px solid var(--border)" }}
      >
        <p
          className="text-xs tracking-widest uppercase mb-10"
          style={{ color: "var(--text-3)" }}
        >
          01 / Portfolio — 2025
        </p>

        <h1
          className="leading-none mb-1"
          style={{ color: "var(--white)",
            fontFamily: "var(--font-dm-serif)",
            fontSize: "clamp(3rem, 5.5vw, 5.5rem)",
          }}
        >
          Full Stack
        </h1>
        <h1
          className="leading-none mb-10"
          style={{
            fontFamily: "var(--font-dm-serif)",
            fontStyle: "italic",
            fontSize: "clamp(3rem, 5.5vw, 5.5rem)",
            color: "var(--text-2)",
          }}
        >
          Developer
        </h1>

        <p
          className="text-sm leading-relaxed mb-12 max-w-md"
          style={{ color: "var(--text-2)" }}
        >
          Building end-to-end web applications with Next.js, React, Laravel &amp;
          Firebase. Focused on responsive UI, CRM systems, workflow automation, and
          real-world business solutions.
        </p>

        <div className="flex gap-4 flex-wrap">
          <Link
            href="mailto:korakot.jorralee@gmail.com"
            className="inline-flex items-center gap-2 px-6 py-3 text-xs uppercase tracking-widest font-medium transition-opacity duration-200 hover:opacity-80"
            style={{ background: "var(--white)", color: "var(--bg)" }}
          >
            <Mail size={13} />
            Get in touch
          </Link>
          <Link
            href="https://github.com/xenonkup"
            target="_blank"
            className="inline-flex items-center gap-2 px-6 py-3 text-xs uppercase tracking-widest transition-all duration-200"
            style={{ border: "1px solid var(--border)", color: "var(--text-2)" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--border-hover)";
              e.currentTarget.style.color = "var(--white)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "var(--border)";
              e.currentTarget.style.color = "var(--text-2)";
            }}
          >
            <Code2 size={13} />
            GitHub
          </Link>
        </div>
      </div>

      {/* Right — hidden on mobile */}
      <div className="hidden md:flex flex-col justify-end px-12 py-20 gap-8">
        <p
          className="select-none leading-none"
          style={{
            fontFamily: "var(--font-dm-serif)",
            fontSize: "clamp(5rem, 12vw, 10rem)",
            color: "var(--ghost)",
          }}
        >
          KJ
        </p>

        {[
          { label: "Location", value: "Bangkok, Thailand", icon: <MapPin size={11} /> },
          { label: "Education", value: "B.Data Science & Software Innovation '24", icon: <GraduationCap size={11} /> },
          { label: "Stack", value: "Next.js · Laravel · MySQL · Firebase", icon: <Layers size={11} /> },
        ].map((m) => (
          <div
            key={m.label}
            className="fade-in"
            style={{ borderTop: "1px solid var(--border)", paddingTop: "1.25rem" }}
          >
            <p className="flex items-center gap-1.5 text-xs uppercase tracking-widest mb-1" style={{ color: "var(--text-3)" }}>
              {m.icon}{m.label}
            </p>
            <p className="text-sm" style={{ color: "var(--text-2)" }}>
              {m.value}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
