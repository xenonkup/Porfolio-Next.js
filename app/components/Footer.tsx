export default function Footer() {
  return (
    <footer className="flex flex-col md:flex-row justify-between items-center gap-2 px-6 py-5 md:px-12 md:py-6">
      <span className="text-xs tracking-widest uppercase" style={{ color: "var(--text-3)" }}>
        © 2025 Korakot Jorralee — All rights reserved
      </span>
      <span className="text-xs tracking-widest uppercase" style={{ color: "var(--text-3)" }}>
        Built with Next.js + Tailwind CSS
      </span>
    </footer>
  );
}
