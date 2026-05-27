"use client";

import SectionHeader from "./SectionHeader";
import { FileCode2, Monitor, Server, Database, Wrench, Zap } from "lucide-react";

const skills = [
  { cat: "Languages", icon: <FileCode2 size={13} />, items: ["HTML", "CSS", "JavaScript", "TypeScript", "PHP", "Python"] },
  { cat: "Frontend", icon: <Monitor size={13} />, items: ["React", "Next.js", "Tailwind CSS", "Bootstrap 5", "Shadcn UI"] },
  { cat: "Backend", icon: <Server size={13} />, items: ["Laravel", "Flask"] },
  { cat: "Databases", icon: <Database size={13} />, items: ["MySQL", "MongoDB", "Firebase Firestore"] },
  { cat: "Tools", icon: <Wrench size={13} />, items: ["Git", "GitHub", "Vercel", "Render", "Figma", "Adobe XD", "Photoshop"] },
  {
    cat: "Core Strengths",
    icon: <Zap size={13} />,
    items: ["CRUD Development", "Responsive UI", "SEO Optimization", "CRM Systems", "Workflow Automation", "Real-time Integration"],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="px-6 py-14 md:px-12 md:py-20"
      style={{ borderBottom: "1px solid var(--border)" }}
    >
      <SectionHeader num="02" title="Technical Skills" />

      <table
        className="w-full border-collapse fade-in"
        style={{ border: "1px solid var(--border)" }}
      >
        <tbody>
          {skills.map((row, i) => (
            <tr
              key={row.cat}
              className="transition-colors duration-200 hover:bg-[var(--bg2)]"
              style={{ borderBottom: i < skills.length - 1 ? "1px solid var(--border)" : "none" }}
            >
              <td
                className="text-xs uppercase tracking-widest whitespace-nowrap align-middle px-4 py-4 md:px-6 w-32 md:w-48"
                style={{ color: "var(--text-3)" }}
              >
                <span className="flex items-center gap-2">
                  {row.icon}
                  {row.cat}
                </span>
              </td>
              <td className="px-4 py-4 md:px-6">
                <div className="flex flex-wrap gap-2">
                  {row.items.map((item) => (
                    <span
                      key={item}
                      className="text-xs px-3 py-1 rounded-full transition-all duration-200 cursor-default"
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
                      {item}
                    </span>
                  ))}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
