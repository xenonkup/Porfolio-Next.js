"use client";

import { useState } from "react";
import SectionHeader from "./SectionHeader";
import { Users, MessageSquare, Globe, Cat, Smile, PenTool, ExternalLink } from "lucide-react";

const webProjects = [
  {
    num: "01",
    icon: <Users size={15} />,
    name: "HR Management System",
    desc: "Internal HR platform supporting leave requests, overtime tracking, and time adjustments. Includes full approval workflow logic, backend queue processing, and automated email notifications.",
    tags: ["Next.js", "React", "Laravel", "MySQL", "Queue System"],
    url: "#",
  },
  {
    num: "02",
    icon: <MessageSquare size={15} />,
    name: "LINE CRM Platform",
    desc: "LINE Official Account management system with CRM features — customer chat management, auto-reply workflows, and message history logging for streamlined business communication.",
    tags: ["Next.js", "React", "Laravel", "MySQL", "LINE Messaging API"],
    url: "#",
  },
  {
    num: "03",
    icon: <Globe size={15} />,
    name: "Nokfa Corporate Website",
    desc: "Multilingual corporate site with real-time Firebase Firestore integration, SEO optimization, case study pages, and analytics tracking via Google Tag Manager.",
    tags: ["Next.js", "TypeScript", "Firebase Firestore", "Tailwind CSS", "Google Tag Manager"],
    url: "https://project-nokfa-website.vercel.app/",
  },
  {
    num: "04",
    icon: <Cat size={15} />,
    name: "Boran Cattery",
    desc: "Cattery website showcasing cat breeds, adoption details, and contact information with a clean and responsive design.",
    tags: ["Next.js", "Tailwind CSS", "Vercel"],
    url: "https://borancattery.vercel.app/",
  },
  {
    num: "05",
    icon: <Smile size={15} />,
    name: "Bigger Smile",
    desc: "Dental clinic website featuring service listings, appointment information, and a modern responsive layout optimized for user experience.",
    tags: ["Next.js", "Tailwind CSS", "Vercel"],
    url: "https://biggersmile.vercel.app/",
  },
];

const designProjects = [
  {
    num: "01",
    type: "UI/UX Design",
    name: "HR Management Dashboard",
    desc: "End-to-end UI design for an internal HR platform — covering leave requests, overtime, time adjustments, and approval workflow screens.",
    tool: "Figma",
    url: "https://www.figma.com/design/MKox15aJwZHofzRxPpajtk/HRDashboard---HR-Management?node-id=2-11",
  },
  {
    num: "02",
    type: "UI/UX Design",
    name: "Bigger Smile Website",
    desc: "Website UI design for a dental clinic — service pages, appointment flow, and a clean layout focused on trust and accessibility.",
    tool: "Figma",
    url: "https://www.figma.com/design/NivDcXvmcuu80uZk2DdhqX/Bigger-smile-Website?node-id=4-3",
  },
  {
    num: "03",
    type: "UI/UX Design",
    name: "Boran Cattery Website",
    desc: "Website UI design for a cat breeder — breed showcasing, photo gallery, and contact sections with a warm and minimal aesthetic.",
    tool: "Figma",
    url: "https://www.figma.com/design/Ilw9YEYN7h4TmQTlclnjpb/BorancatteryWebsite?node-id=0-1",
  },
  {
    num: "04",
    type: "UI/UX Design",
    name: "Nokfa Corporate Website",
    desc: "Full website UI design for a corporate client — multilingual sections, case studies, and a structured layout for business credibility.",
    tool: "Figma",
    url: "https://www.figma.com/design/omvlF2cuKAVNmjw97PVmMV/Website-Nokfa?node-id=1-3",
  },
];

export default function Projects() {
  const [tab, setTab] = useState<"web" | "design">("web");

  return (
    <section
      id="projects"
      className="px-6 py-14 md:px-12 md:py-20"
      style={{ borderBottom: "1px solid var(--border)" }}
    >
      <SectionHeader num="04" title="Projects" />

      {/* Tabs */}
      <div className="flex mb-12" style={{ borderBottom: "1px solid var(--border)" }}>
        {[
          { key: "web", label: "Web Projects (5)" },
          { key: "design", label: "Design Projects (4)" },
        ].map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key as "web" | "design")}
            className="px-4 py-3 md:px-6 text-xs uppercase tracking-widest transition-all duration-200 -mb-px"
            style={{
              color: tab === t.key ? "var(--white)" : "var(--text-3)",
              borderBottom: tab === t.key ? "2px solid var(--white)" : "2px solid transparent",
              background: "transparent",
              cursor: "pointer",
              fontFamily: "var(--font-dm-sans)",
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Web Projects */}
      {tab === "web" && (
        <div className="flex flex-col" style={{ border: "1px solid var(--border)" }}>
          {webProjects.map((p, i) => (
            <a
              key={p.num}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="grid items-start gap-4 md:gap-6 px-5 py-6 md:px-8 md:py-7 transition-colors duration-200 hover:bg-[var(--bg2)] group"
              style={{
                gridTemplateColumns: "40px 1fr",
                borderBottom: i < webProjects.length - 1 ? "1px solid var(--border)" : "none",
                textDecoration: "none",
              }}
            >
              <span
                className="leading-none pt-1"
                style={{ fontFamily: "var(--font-dm-serif)", fontSize: "1.8rem", color: "var(--ghost)" }}
              >
                {p.num}
              </span>

              <div>
                <h3 className="flex items-center gap-2 text-xl mb-2" style={{ fontFamily: "var(--font-dm-serif)", color: "var(--white)" }}>
                  <span style={{ color: "var(--text-3)" }}>{p.icon}</span>
                  {p.name}
                </h3>
                <p className="text-sm leading-relaxed mb-3" style={{ color: "var(--text-2)" }}>
                  {p.desc}
                </p>
                <div className="flex flex-wrap gap-2">
                  {p.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-0.5 tracking-wide"
                      style={{ border: "1px solid var(--border)", color: "var(--text-3)" }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>
      )}

      {/* Design Projects */}
      {tab === "design" && (
        <div
          className="grid grid-cols-1 md:grid-cols-2"
          style={{ gap: "1px", background: "var(--border)", border: "1px solid var(--border)" }}
        >
          {designProjects.map((p) => (
            <a
              key={p.num}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-8 md:px-8 md:py-10 transition-colors duration-200 hover:bg-[var(--bg3)] block group"
              style={{ background: "var(--bg)", textDecoration: "none" }}
            >
              <div className="flex justify-between items-start mb-4">
                <p className="text-xs tracking-widest" style={{ color: "var(--text-3)" }}>{p.num} /</p>
                <span
                  className="text-xs transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  style={{ color: "var(--text-3)" }}
                >
                  <ExternalLink size={13} />
                </span>
              </div>
              <span
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest px-2 py-0.5 mb-4"
                style={{ border: "1px solid var(--border)", color: "var(--text-3)" }}
              >
                <PenTool size={10} />
                {p.type}
              </span>
              <h3 className="text-2xl mb-2 leading-snug" style={{ fontFamily: "var(--font-dm-serif)", color: "var(--white)" }}>
                {p.name}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--text-2)" }}>{p.desc}</p>
              <p className="mt-6 text-xs uppercase tracking-widest" style={{ color: "var(--text-3)" }}>{p.tool}</p>
            </a>
          ))}
        </div>
      )}
    </section>
  );
}
