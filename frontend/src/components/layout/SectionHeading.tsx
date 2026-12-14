interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
}: SectionHeadingProps) {
  const alignClass = align === 'center' ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl';
  return (
    <div className={alignClass}>
      {eyebrow && (
        <p className="text-xs font-semibold uppercase tracking-wider text-accent-cyan">{eyebrow}</p>
      )}
      <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">{title}</h2>
      {description && <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">{description}</p>}
    </div>
  );
}
