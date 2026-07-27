const DOT = <span className="mx-6 inline-block h-1.5 w-1.5 rounded-full bg-current opacity-40" />;

export default function MarqueeStrip({ items }: { items: string[] }) {
  const track = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-[var(--border)] bg-[var(--accent)] py-4 text-[var(--accent-fg)]">
      <div className="marquee-track flex w-max whitespace-nowrap">
        {[0, 1].map((rep) => (
          <div key={rep} className="flex items-center text-sm font-semibold uppercase tracking-widest">
            {track.map((item, i) => (
              <span key={`${rep}-${i}`} className="flex items-center">
                {item}
                {DOT}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
