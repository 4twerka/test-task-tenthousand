'use client';

import { useFeedbackStore } from '../model/useFeedbackStore';
import { Button } from '@/components/ui/button';

export function MutationFeedback() {
  const errorMessage = useFeedbackStore((s) => s.errorMessage);
  const setErrorMessage = useFeedbackStore((s) => s.setErrorMessage);

  if (!errorMessage) return null;

  return (
    <div
      role="alert"
      className="mb-4 flex items-center justify-between gap-3 rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive"
    >
      <span>{errorMessage}</span>
      <Button type="button" variant="outline" size="sm" onClick={() => setErrorMessage(null)}>
        Dismiss
      </Button>
    </div>
  );
}
