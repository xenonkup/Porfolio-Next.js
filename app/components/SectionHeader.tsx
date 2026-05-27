interface Props {
  num: string;
  title: string;
}

export default function SectionHeader({ num, title }: Props) {
  return (
    <div className="flex items-baseline gap-4 mb-14 fade-in">
      <span className="text-xs tracking-widest" style={{ color: "var(--text-3)" }}>
        {num}
      </span>
      <h2
        className="text-3xl font-normal"
        style={{ fontFamily: "var(--font-dm-serif)", color: "var(--white)" }}
      >
        {title}
      </h2>
      <div className="flex-1 h-px" style={{ background: "var(--border)" }} />
    </div>
  );
}
