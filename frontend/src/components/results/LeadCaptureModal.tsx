import { Mail } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Button } from '../ui/Button';
import { ErrorMessage } from '../ui/ErrorMessage';
import { Input } from '../ui/Input';
import { Modal } from '../ui/Modal';
import { Select } from '../ui/Select';

export interface LeadSubmissionPayload {
  email: string;
  companyName?: string;
  role?: string;
  monthlySpendBand?: string;
}

interface LeadCaptureModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  submitLabel?: string;
  isSubmitting?: boolean;
  errorMessage?: string | null;
  onSubmit: (payload: LeadSubmissionPayload) => Promise<void> | void;
}

const SPEND_BANDS = [
  { value: '', label: 'Prefer not to say' },
  { value: 'under_500', label: 'Under $500 / month' },
  { value: '500_2500', label: '$500 – $2,500 / month' },
  { value: '2500_10000', label: '$2,500 – $10,000 / month' },
  { value: 'over_10000', label: '$10,000+ / month' },
];

export function LeadCaptureModal({
  open,
  onClose,
  title = 'Save & Email Your Report',
  description = 'Get a permanent public share link and an emailed copy of your breakdown. Your email is never shown on the public link.',
  submitLabel = 'Save & Send Report',
  isSubmitting = false,
  errorMessage = null,
  onSubmit,
}: LeadCaptureModalProps) {
  const [email, setEmail] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [role, setRole] = useState('');
  const [monthlySpendBand, setMonthlySpendBand] = useState('');
  const [emailError, setEmailError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setEmailError('Enter a valid work or personal email address.');
      return;
    }
    setEmailError(null);
    await onSubmit({
      email: trimmed,
      companyName: companyName.trim() || undefined,
      role: role.trim() || undefined,
      monthlySpendBand: monthlySpendBand || undefined,
    });
  };

  return (
    <Modal open={open} onClose={onClose} title={title} description={description}>
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <Input
          label="Email address *"
          type="email"
          required
          placeholder="you@company.com"
          value={email}
          error={emailError ?? undefined}
          onChange={(e) => setEmail(e.target.value)}
        />

        <div className="grid gap-3 sm:grid-cols-2">
          <Input
            label="Company name (optional)"
            placeholder="Acme AI"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
          />
          <Input
            label="Role (optional)"
            placeholder="CTO / ML Engineer"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          />
        </div>

        <Select
          label="Monthly LLM spend band (optional)"
          value={monthlySpendBand}
          options={SPEND_BANDS}
          onChange={(e) => setMonthlySpendBand(e.target.value)}
        />

        {errorMessage && <ErrorMessage title="Unable to save report" message={errorMessage} />}

        <div className="flex items-center justify-end gap-3 pt-2">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button
            type="submit"
            isLoading={isSubmitting}
            leftIcon={<Mail className="h-4 w-4" aria-hidden="true" />}
          >
            {submitLabel}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
