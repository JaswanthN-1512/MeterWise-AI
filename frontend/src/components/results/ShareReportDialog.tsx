import { Check, Copy, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';

interface ShareReportDialogProps {
  open: boolean;
  onClose: () => void;
  publicId: string | null;
  reportUrl: string | null;
  emailStatus?: string | null;
  emailError?: string | null;
}

export function ShareReportDialog({
  open,
  onClose,
  publicId,
  reportUrl,
  emailStatus,
  emailError,
}: ShareReportDialogProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!reportUrl) return;
    try {
      await navigator.clipboard.writeText(reportUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: user can still copy directly from input
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Shareable Public Report"
      description="Email and company details are stripped from this public link."
    >
      <div className="space-y-4">
        {emailStatus && (
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <Badge tone={emailStatus === 'sent' ? 'emerald' : 'amber'}>
              {emailStatus === 'sent' ? 'Report email sent' : `Email status: ${emailStatus}`}
            </Badge>
            {emailError && <span className="text-ink-secondary">{emailError}</span>}
          </div>
        )}

        {reportUrl && (
          <div className="flex items-center gap-2">
            <input
              type="text"
              readOnly
              aria-label="Public report URL"
              value={reportUrl}
              className="w-full rounded-xl border border-line bg-canvas px-3 py-2 font-mono text-xs text-ink-primary"
            />
            <Button
              variant="secondary"
              size="sm"
              onClick={handleCopy}
              leftIcon={
                copied ? (
                  <Check className="h-3.5 w-3.5 text-savings" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                )
              }
            >
              {copied ? 'Copied' : 'Copy'}
            </Button>
          </div>
        )}

        <div className="flex items-center justify-end gap-3 pt-2">
          <Button variant="secondary" onClick={onClose}>
            Done
          </Button>
          {publicId && (
            <Link
              to={`/report/${publicId}`}
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-accent px-4 text-sm font-medium text-white hover:bg-accent-hover"
            >
              Open Public View
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </Modal>
  );
}
