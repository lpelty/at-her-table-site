type Props = { label?: string; className?: string };

export function SectionDivider({ label, className = "" }: Props) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`}>
      <span className="hairline" aria-hidden />
      {label ? (
        <span className="font-sans text-[0.7rem] uppercase tracking-[0.32em] text-gold">
          {label}
        </span>
      ) : null}
      <span className="hairline" aria-hidden />
    </div>
  );
}
