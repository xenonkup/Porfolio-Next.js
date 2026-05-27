import SectionHeader from "./SectionHeader";

export default function About() {
  return (
    <section
      id="about"
      className="px-6 py-14 md:px-12 md:py-20"
      style={{ borderBottom: "1px solid var(--border)" }}
    >
      <SectionHeader num="05" title="About" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 fade-in">
        <p className="text-sm leading-loose" style={{ color: "var(--text-2)" }}>
          Full Stack Developer with hands-on experience building end-to-end web
          applications using Next.js, React, Laravel, MySQL, and Firebase. Skilled
          in developing responsive frontend interfaces, integrating backend services,
          and supporting business workflows through internal systems and CRM platforms.
          <br /><br />
          Experienced in building modern websites, admin tools, and database-driven
          applications with a focus on usability, maintainability, and real-world
          business needs. Bachelor of Data Science and Software Innovation, Graduated 2024.
        </p>

        <blockquote
          className="text-2xl md:text-3xl leading-snug pl-6"
          style={{
            fontFamily: "var(--font-dm-serif)",
            fontStyle: "italic",
            color: "var(--text-3)",
            borderLeft: "1px solid var(--border)",
          }}
        >
          &ldquo;Focused on usability, maintainability, and real&#8209;world business needs.&rdquo;
        </blockquote>
      </div>
    </section>
  );
}
