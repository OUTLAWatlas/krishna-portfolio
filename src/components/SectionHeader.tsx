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
      <div className="flex items-start gap-3 px-4 py-5 sm:px-6 md:col-span-3 md:py-10">
        <span className="flex size-8 shrink-0 items-center justify-center border border-cyan font-mono text-[11px] font-semibold text-cyan">{index}</span>
        <span className="pt-2 font-mono text-[10px] tracking-[0.1em] text-slate">{label}</span>
      </div>
      <div className="px-4 pb-8 pt-2 sm:px-6 md:col-span-9 md:py-10">
        <h2 id={id} className="max-w-[25ch] text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-ink">
          {title}
        </h2>
        {kicker && <p className="mt-4 max-w-[62ch] text-[15px] leading-relaxed text-slate">{kicker}</p>}
      </div>
    </div>
  );
}
