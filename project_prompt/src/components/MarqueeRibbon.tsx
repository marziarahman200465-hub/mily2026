interface MarqueeRibbonProps {
  text: string;
}

export function MarqueeRibbon({ text }: MarqueeRibbonProps) {
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-b border-[#284775] bg-[#0D1E37] py-3 select-none"
    >
      <div className="flex whitespace-nowrap animate-marquee text-xs tracking-wider text-[#F2D396]/90">
        <span className="pr-4">{text}</span>
        <span className="pr-4">{text}</span>
        <span className="pr-4">{text}</span>
        <span className="pr-4">{text}</span>
      </div>
    </div>
  );
}
