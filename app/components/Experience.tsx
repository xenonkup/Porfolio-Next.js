import SectionHeader from "./SectionHeader";

const experiences = [
  {
    company: "Four Insurance Broker",
    role: "Full Stack Developer",
    project: "Internal HR & CRM Platform",
    bullets: [
      "Developed an internal HR web application using Next.js / React, Laravel, and MySQL to support leave, overtime, and time adjustment workflows",
      "Built end-to-end features including responsive frontend screens, approval workflow logic, backend processing, and queue-based email notifications",
      "Developed a LINE Official Account management and CRM web app with customer chat management, auto-reply workflows, and message history logging",
      "Connected frontend interfaces with backend services and database-driven modules to manage communication workflows efficiently",
    ],
  },
  {
    company: "Nokfa Company",
    role: "Web Developer",
    project: "Corporate Website",
    bullets: [
      "Developed a corporate website using Next.js, TypeScript, and Firebase Firestore with real-time data integration and CRUD-based message management",
      "Built responsive UI components with Tailwind CSS and implemented server actions for form processing",
      "Delivered multilingual content sections, SEO optimization, case study pages, and analytics integration through Google Tag Manager",
    ],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="px-6 py-14 md:px-12 md:py-20"
      style={{ borderBottom: "1px solid var(--border)" }}
    >
      <SectionHeader num="03" title="Experience" />

      <div className="flex flex-col">
        {experiences.map((exp, i) => (
          <div
            key={exp.company}
            className="grid grid-cols-1 md:grid-cols-[220px_1fr] transition-colors duration-200 hover:bg-[var(--bg2)] fade-in"
            style={{
              border: "1px solid var(--border)",
              borderBottom: i < experiences.length - 1 ? "none" : "1px solid var(--border)",
            }}
          >
            {/* Left */}
            <div
              className="px-5 py-6 md:px-6 md:py-8 border-b md:border-b-0 md:border-r"
              style={{ borderColor: "var(--border)" }}
            >
              <p className="text-sm font-medium mb-1 tracking-wide" style={{ color: "var(--white)" }}>
                {exp.company}
              </p>
              <p className="text-xs tracking-widest uppercase" style={{ color: "var(--text-3)" }}>
                {exp.role}
              </p>
            </div>

            {/* Right */}
            <div className="px-5 py-6 md:px-8 md:py-8">
              <p
                className="text-lg mb-4"
                style={{ fontFamily: "var(--font-dm-serif)", color: "var(--white)" }}
              >
                {exp.project}
              </p>
              <ul className="flex flex-col gap-2">
                {exp.bullets.map((b, j) => (
                  <li
                    key={j}
                    className="text-sm leading-relaxed pl-4 relative"
                    style={{ color: "var(--text-2)" }}
                  >
                    <span className="absolute left-0" style={{ color: "var(--text-3)" }}>–</span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
