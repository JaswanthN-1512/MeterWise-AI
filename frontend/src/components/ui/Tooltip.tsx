import { Info } from 'lucide-react';
import { useState, useId } from 'react';

interface TooltipProps {
  content: string;
  label?: string;
}

export function Tooltip({ content, label = 'More information' }: TooltipProps) {
  const [open, setOpen] = useState(false);
  const tooltipId = useId();

  return (
    <span className="relative inline-flex items-center">
      <button
        type="button"
        aria-label={label}
        aria-describedby={open ? tooltipId : undefined}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        className="inline-flex h-4 w-4 items-center justify-center rounded-full text-ink-secondary hover:text-ink-primary"
      >
        <Info className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
      {open && (
        <span
          id={tooltipId}
          role="tooltip"
          className="absolute bottom-full left-1/2 z-30 mb-2 w-60 -translate-x-1/2 rounded-lg border border-line bg-surface-elevated p-2.5 text-xs font-normal text-ink-primary shadow-xl"
        >
          {content}
        </span>
      )}
    </span>
  );
}
