import { useCallback, useEffect, useState } from 'react';
import { createDefaultWorkload, workloadFormSchema } from '../lib/validation';
import type { WorkloadLine } from '../types/workload';

const STORAGE_KEY = 'meterwise.workloads.v1';

function readStoredWorkloads(): WorkloadLine[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [createDefaultWorkload(1)];
    const parsed = JSON.parse(raw) as unknown;
    const result = workloadFormSchema.safeParse({ workloads: parsed });
    if (result.success) {
      return result.data.workloads;
    }
  } catch {
    // Ignore corrupted storage and fall back to default workload
  }
  return [createDefaultWorkload(1)];
}

export function useWorkloadStorage() {
  const [workloads, setWorkloads] = useState<WorkloadLine[]>(() => readStoredWorkloads());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(workloads));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }, [workloads]);

  const resetWorkloads = useCallback(() => {
    const defaults = [createDefaultWorkload(1)];
    setWorkloads(defaults);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(defaults));
    } catch {
      // Ignore storage errors
    }
    return defaults;
  }, []);

  return { workloads, setWorkloads, resetWorkloads };
}
