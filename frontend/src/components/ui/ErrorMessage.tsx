import { AlertCircle } from 'lucide-react';
import type { ReactNode } from 'react';

interface ErrorMessageProps {
  title?: string;
  message: string;
  action?: ReactNode;
}

export function ErrorMessage({ title = 'Something went wrong', message, action }: ErrorMessageProps) {
  return (
    <div
      role="alert"
      className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-200 flex items-start gap-3"
    >
      <AlertCircle className="h-5 w-5 shrink-0 text-red-400 mt-0.5" aria-hidden="true" />
      <div className="flex-1 space-y-1">
        <p className="font-medium text-red-100">{title}</p>
        <p className="text-xs text-red-200/90 leading-relaxed">{message}</p>
        {action && <div className="pt-2">{action}</div>}
      </div>
    </div>
  );
}
