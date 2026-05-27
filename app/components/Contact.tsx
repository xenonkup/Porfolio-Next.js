import Link from "next/link";
import SectionHeader from "./SectionHeader";
import { Mail, Phone, Link2, GraduationCap, ArrowUpRight, ArrowRight } from "lucide-react";

const contactLinks = [
  { label: "Email", value: "korakot.jorralee@gmail.com", href: "mailto:korakot.jorralee@gmail.com", rowIcon: <Mail size={14} />, arrowIcon: <ArrowUpRight size={14} /> },
  { label: "Phone", value: "(+66) 64-328-9060", href: "tel:+66643289060", rowIcon: <Phone size={14} />, arrowIcon: <ArrowRight size={14} /> },
  { label: "GitHub", value: "github.com/xenonkup", href: "https://github.com/xenonkup", rowIcon: <Link2 size={14} />, arrowIcon: <ArrowUpRight size={14} /> },
  { label: "Education", value: "B.Data Science & Software Innovation '24", href: "#", rowIcon: <GraduationCap size={14} />, arrowIcon: <ArrowRight size={14} /> },
];

export default function Contact() {
  return (
    <section id="contact" style={{ borderBottom: "1px solid var(--border)" }}>
      <div className="grid grid-cols-1 md:grid-cols-2">
        {/* Left */}
        <div
          className="px-6 py-14 md:px-12 md:py-20 fade-in"
          style={{ borderRight: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}
        >
          <SectionHeader num="06" title="Contact" />

          <h3
            className="mb-6 leading-snug"
            style={{
              fontFamily: "var(--font-dm-serif)",
              fontSize: "clamp(2rem, 4vw, 3.5rem)",
              color: "var(--white)",
            }}
          >
            Let&apos;s build
            <br />
            <em style={{ color: "var(--text-3)" }}>something great</em>
          </h3>

          <p className="text-sm leading-relaxed mb-8 max-w-sm" style={{ color: "var(--text-2)" }}>
            Open to full-time roles, freelance projects, or just a good conversation about code and design.
          </p>

          <Link
            href="mailto:korakot.jorralee@gmail.com"
            className="inline-flex items-center gap-2 px-6 py-3 text-xs uppercase tracking-widest font-medium transition-opacity duration-200 hover:opacity-80"
            style={{ background: "var(--white)", color: "var(--bg)" }}
          >
            Send a message →
          </Link>
        </div>

        {/* Right */}
        <div className="flex flex-col justify-center px-6 py-10 md:px-12 md:py-20 fade-in">
          {contactLinks.map((c, i) => (
            <Link
              key={c.label}
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              className="flex justify-between items-center py-5 transition-all duration-200 group"
              style={{
                borderTop: i === 0 ? "1px solid var(--border)" : undefined,
                borderBottom: "1px solid var(--border)",
                textDecoration: "none",
              }}
            >
              <div className="flex items-center gap-3">
                <span style={{ color: "var(--text-3)" }}>{c.rowIcon}</span>
                <div>
                  <p className="text-xs uppercase tracking-widest mb-1" style={{ color: "var(--text-3)" }}>
                    {c.label}
                  </p>
                  <p
                    className="text-sm transition-colors duration-200 contact-hover-value"
                    style={{ color: "var(--text-2)" }}
                  >
                    {c.value}
                  </p>
                </div>
              </div>
              <span
                className="transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 contact-hover-arrow"
                style={{ color: "var(--text-3)" }}
              >
                {c.arrowIcon}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
