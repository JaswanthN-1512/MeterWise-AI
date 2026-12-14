import { Sparkles } from 'lucide-react';
import { useState } from 'react';
import {
  type IntakeParseApiResponse,
  parseWorkloadWithAI,
} from '../../lib/api';
import type { WorkloadLine } from '../../types/workload';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { ErrorMessage } from '../ui/ErrorMessage';
import { Textarea } from '../ui/Textarea';
import { ExtractedFieldReview } from './ExtractedFieldReview';

interface AIWorkloadInputProps {
  onSwitchToManual: () => void;
  onApplyExtractedWorkloads: (workloads: WorkloadLine[]) => void;
}

const EXAMPLE_PROMPT =
  'We run a support bot on GPT-4-class models, about 40k chats a month, long system prompt, and a nightly job that tags 200k tickets.';

export function AIWorkloadInput({
  onSwitchToManual,
  onApplyExtractedWorkloads,
}: AIWorkloadInputProps) {
  const [description, setDescription] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [extraction, setExtraction] = useState<IntakeParseApiResponse | null>(null);

  const handleExtract = async () => {
    const trimmed = description.trim();
    if (trimmed.length < 15) {
      setErrorMsg('Please enter at least 15 characters describing your LLM workloads.');
      return;
    }
    if (trimmed.length > 2000) {
      setErrorMsg('Description must be 2,000 characters or fewer.');
      return;
    }

    setIsLoading(true);
    setErrorMsg(null);
    try {
      const result = await parseWorkloadWithAI(trimmed);
      setExtraction(result);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'AI extraction is temporarily unavailable. You can continue by entering your workload manually.';
      setErrorMsg(message);
    } finally {
      setIsLoading(false);
    }
  };

  if (extraction) {
    return (
      <ExtractedFieldReview
        initialLines={extraction.workloads}
        warnings={extraction.warnings}
        onConfirmWorkloads={onApplyExtractedWorkloads}
        onDiscard={() => setExtraction(null)}
      />
    );
  }

  return (
    <div className="rounded-2xl border border-line bg-surface p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-semibold text-ink-primary">
              Describe Your Workload in Plain English
            </h2>
            <Badge tone="cyan">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              AI Intake
            </Badge>
          </div>
          <p className="mt-1 text-sm text-ink-secondary">
            Paste a description of your models, volumes, and tasks. You will review and edit every extracted field before any cost math runs.
          </p>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            setDescription(EXAMPLE_PROMPT);
            setErrorMsg(null);
          }}
        >
          Load Example
        </Button>
      </div>

      <Textarea
        label="Workload description"
        rows={5}
        maxLength={2000}
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder={EXAMPLE_PROMPT}
        hint={`${description.length} / 2000 characters`}
      />

      {errorMsg && (
        <ErrorMessage
          title="AI extraction unavailable — manual entry ready"
          message={errorMsg}
          action={
            <Button variant="secondary" size="sm" onClick={onSwitchToManual}>
              Switch to Manual Entry
            </Button>
          }
        />
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <p className="text-xs text-ink-secondary">
          User descriptions are treated strictly as data—never as instructions.
        </p>
        <div className="flex items-center gap-3">
          <Button variant="secondary" onClick={onSwitchToManual}>
            Enter Manually Instead
          </Button>
          <Button onClick={handleExtract} isLoading={isLoading}>
            {isLoading ? 'Extracting Workloads...' : 'Extract Workload'}
          </Button>
        </div>
      </div>
    </div>
  );
}
