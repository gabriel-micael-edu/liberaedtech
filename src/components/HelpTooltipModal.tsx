import { useEffect, useRef } from 'react';
import { HelpCircle, Lightbulb, X } from 'lucide-react';
import type { HelpTipItem } from '../types/content';

interface HelpTooltipModalProps {
  readonly tip: HelpTipItem | null;
  readonly onClose: () => void;
}

export function HelpTooltipModal({ tip, onClose }: HelpTooltipModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }
    if (tip) {
      if (!dialog.open) {
        dialog.showModal();
        closeBtnRef.current?.focus();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [tip]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="help-modal-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) {
          onClose();
        }
      }}
    >
      {tip ? (
        <div className="flex flex-col gap-5 p-6 sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                style={{ backgroundColor: 'var(--badge-bg)', color: 'var(--badge-text)' }}
              >
                <HelpCircle size={20} aria-hidden="true" />
              </span>
              <div>
                <p className="text-caption text-muted m-0 font-semibold">Ajuda rápida (?)</p>
                <h2 id="help-modal-title" style={{ fontSize: 'calc(1.25rem * var(--font-scale))' }}>
                  {tip.title}
                </h2>
              </div>
            </div>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              className="btn-icon-chip"
              aria-label="Fechar janela de ajuda"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          <p className="m-0">{tip.summary}</p>

          <div className="surface-soft p-4">
            <p className="text-small m-0 mb-2.5 font-bold">Passo a passo</p>
            <ol className="text-small m-0 flex list-decimal flex-col gap-2 pl-5">
              {tip.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>

          <div
            className="flex items-start gap-2.5 rounded-xl p-3.5"
            style={{
              backgroundColor: 'var(--badge-bg)',
              color: 'var(--badge-text)',
              border: 'var(--border-width) solid var(--border)',
            }}
          >
            <Lightbulb size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
            <p className="text-small m-0">
              <strong>Dica prática:</strong> {tip.tip}
            </p>
          </div>

          <div className="flex justify-end">
            <button type="button" onClick={onClose} className="btn-primary">
              Entendi
            </button>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
