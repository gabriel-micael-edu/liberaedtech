import { useCallback, useEffect, useRef, useState } from 'react';
import { copyToClipboard } from './clipboard';

interface CopyFeedbackResult {
  readonly copied: boolean;
  readonly copy: (value: string, successMessage: string, fallbackMessage: string) => Promise<void>;
}

export function useCopyFeedback(
  onAnnounce: (message: string) => void,
  durationMs = 2500,
): CopyFeedbackResult {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const copy = useCallback(
    async (value: string, successMessage: string, fallbackMessage: string): Promise<void> => {
      const ok = await copyToClipboard(value);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }

      if (ok) {
        setCopied(true);
        onAnnounce(successMessage);
        timerRef.current = window.setTimeout(() => {
          timerRef.current = null;
          setCopied(false);
        }, durationMs);
      } else {
        setCopied(false);
        onAnnounce(fallbackMessage);
      }
    },
    [durationMs, onAnnounce],
  );

  return { copied, copy };
}
