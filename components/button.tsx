import Link from "next/link";

type Variant = "primary" | "ghost";

type Props = {
  href: string;
  variant?: Variant;
  children: React.ReactNode;
  className?: string;
};

const base =
  "inline-flex items-center justify-center px-9 py-4 text-xs font-medium uppercase tracking-[0.22em] transition-all duration-500 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 focus-visible:ring-offset-2 focus-visible:ring-offset-cream";

const variants: Record<Variant, string> = {
  primary:
    "bg-gold text-cream shadow-[0_8px_24px_-12px_rgba(109,61,71,0.55)] hover:bg-gold-deep hover:shadow-[0_12px_28px_-12px_rgba(109,61,71,0.75)] hover:-translate-y-0.5",
  ghost:
    "border border-espresso/30 text-espresso hover:bg-espresso hover:text-cream hover:border-espresso",
};

export function Button({ href, variant = "primary", children, className = "" }: Props) {
  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </Link>
  );
}
