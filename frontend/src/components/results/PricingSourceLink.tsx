import { ExternalLink } from 'lucide-react';

interface PricingSourceLinkProps {
  url: string;
  label?: string;
}

export function PricingSourceLink({ url, label = 'Official pricing' }: PricingSourceLinkProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 text-xs font-medium text-accent-cyan hover:underline"
    >
      <span>{label}</span>
      <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
    </a>
  );
}
