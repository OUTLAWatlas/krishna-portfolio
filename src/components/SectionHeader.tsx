type Props = {
  index: string;
  label: string;
  title: string;
  kicker?: string;
  id?: string;
};

export function SectionHeader({ index, label, title, kicker, id }: Props) {
  return (
    <div className="hairline-grid grid-cols-1 border-b border-line md:grid-cols-12">
      <div className="flex items-start gap-3 px-4 py-5 sm:px-6 md:col-span-3 md:py-8">
        <span className="font-mono text-[12px] text-cyan">[{index}]</span>
        <span className="font-mono text-[12px] tracking-[0.08em] text-slate">{label}</span>
      </div>
      <div className="px-4 pb-8 pt-2 sm:px-6 md:col-span-9 md:py-8">
        <h2 id={id} className="max-w-[22ch] text-[clamp(1.75rem,3.4vw,2.75rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-ink">
          {title}
        </h2>
        {kicker && <p className="mt-4 max-w-[62ch] text-[15px] leading-relaxed text-slate">{kicker}</p>}
      </div>
    </div>
  );
}
