import { useEffect, useRef } from 'react';
import {
  Contrast,
  Moon,
  MousePointerClick,
  RotateCcw,
  Sun,
  X,
} from 'lucide-react';
import {
  DEFAULT_FONT_SCALE,
  FONT_SCALE_STEP,
  MAX_FONT_SCALE,
  MIN_FONT_SCALE,
  type AccessibilityPreferences,
} from '../types/preferences';
import { clampFontScale } from '../lib/validators';

interface AccessibilityBarProps {
  readonly isOpen: boolean;
  readonly preferences: AccessibilityPreferences;
  readonly onChange: (next: AccessibilityPreferences) => void;
  readonly onClose: () => void;
  readonly onAnnounce: (message: string) => void;
}

export function AccessibilityBar({
  isOpen,
  preferences,
  onChange,
  onClose,
  onAnnounce,
}: AccessibilityBarProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }
    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
        closeBtnRef.current?.focus();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const fontPercent = Math.round(preferences.fontScale * 100);
  const isHighContrast = preferences.contrast === 'high';
  const isDark = preferences.theme === 'dark';

  const updateFontScale = (delta: number): void => {
    const nextScale = clampFontScale(preferences.fontScale + delta);
    onChange({ ...preferences, fontScale: nextScale });
    onAnnounce(`Tamanho da fonte ajustado para ${Math.round(nextScale * 100)} por cento.`);
  };

  const resetFontScale = (): void => {
    onChange({ ...preferences, fontScale: DEFAULT_FONT_SCALE });
    onAnnounce('Tamanho da fonte restaurado para 100 por cento.');
  };

  const toggleContrast = (): void => {
    const nextContrast = isHighContrast ? 'normal' : 'high';
    onChange({ ...preferences, contrast: nextContrast });
    onAnnounce(
      nextContrast === 'high' ? 'Alto contraste ativado.' : 'Alto contraste desativado.',
    );
  };

  const toggleCursor = (): void => {
    const nextCursor = !preferences.cursorHighlight;
    onChange({ ...preferences, cursorHighlight: nextCursor });
    onAnnounce(nextCursor ? 'Destaque do mouse ativado.' : 'Destaque do mouse desativado.');
  };

  const toggleTheme = (): void => {
    const nextTheme = isDark ? 'light' : 'dark';
    onChange({ ...preferences, theme: nextTheme });
    onAnnounce(nextTheme === 'dark' ? 'Tema escuro ativado.' : 'Tema claro ativado.');
  };

  return (
    <dialog
      ref={dialogRef}
      className="a11y-dialog"
      aria-labelledby="a11y-dialog-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) {
          onClose();
        }
      }}
    >
      {isOpen ? (
        <div className="flex flex-col gap-5 p-6 sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-caption text-muted m-0 font-semibold">
                Teste ao vivo neste site
              </p>
              <h2 id="a11y-dialog-title" style={{ fontSize: 'calc(1.35rem * var(--font-scale))' }}>
                Painel de Acessibilidade
              </h2>
            </div>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              className="btn-icon-chip"
              aria-label="Fechar painel de acessibilidade"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          <p className="text-small text-muted m-0">
            Os controles abaixo espelham os recursos inclusivos do Escape Room (Oficial) 3.0 e
            ficam salvos neste navegador.
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            {/* Alto Contraste */}
            <div className="surface-soft flex flex-col justify-between gap-3 p-4">
              <div className="flex items-start gap-2.5">
                <Contrast size={20} className="text-accent mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="m-0 font-bold">Alto contraste</p>
                  <p className="text-caption text-muted m-0">
                    Bordas e cores reforçadas (WCAG AAA).
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={toggleContrast}
                aria-pressed={isHighContrast}
                className={isHighContrast ? 'btn-primary w-full' : 'btn-secondary w-full'}
              >
                {isHighContrast ? 'Ativado' : 'Ativar'}
              </button>
            </div>

            {/* Destacar o mouse */}
            <div className="surface-soft flex flex-col justify-between gap-3 p-4">
              <div className="flex items-start gap-2.5">
                <MousePointerClick
                  size={20}
                  className="text-accent mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="m-0 font-bold">Destacar o mouse</p>
                  <p className="text-caption text-muted m-0">
                    Anel visual ao redor do cursor para projetor.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={toggleCursor}
                aria-pressed={preferences.cursorHighlight}
                className={preferences.cursorHighlight ? 'btn-primary w-full' : 'btn-secondary w-full'}
              >
                {preferences.cursorHighlight ? 'Ativado' : 'Ativar'}
              </button>
            </div>

            {/* Tema Claro / Escuro */}
            <div className="surface-soft flex flex-col justify-between gap-3 p-4">
              <div className="flex items-start gap-2.5">
                {isDark ? (
                  <Moon size={20} className="text-accent mt-0.5 shrink-0" aria-hidden="true" />
                ) : (
                  <Sun size={20} className="text-accent mt-0.5 shrink-0" aria-hidden="true" />
                )}
                <div>
                  <p className="m-0 font-bold">Tema Claro / Escuro</p>
                  <p className="text-caption text-muted m-0">
                    Atual: {isDark ? 'Tema Escuro' : 'Tema Claro'}.
                  </p>
                </div>
              </div>
              <button type="button" onClick={toggleTheme} className="btn-secondary w-full">
                {isDark ? 'Mudar para Claro' : 'Mudar para Escuro'}
              </button>
            </div>

            {/* Tamanho da fonte */}
            <div className="surface-soft flex flex-col justify-between gap-3 p-4">
              <div>
                <p className="m-0 font-bold">Tamanho da fonte</p>
                <p className="text-caption text-muted m-0">Ajuste entre 85% e 160%.</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => updateFontScale(-FONT_SCALE_STEP)}
                  disabled={preferences.fontScale <= MIN_FONT_SCALE}
                  className="btn-secondary flex-1 px-3 py-2 disabled:opacity-50"
                  aria-label="Diminuir tamanho da fonte"
                >
                  A-
                </button>
                <span
                  className="min-w-[3.6rem] text-center font-bold"
                  aria-live="polite"
                  aria-label={`Escala atual ${fontPercent} por cento`}
                >
                  {fontPercent}%
                </span>
                <button
                  type="button"
                  onClick={() => updateFontScale(FONT_SCALE_STEP)}
                  disabled={preferences.fontScale >= MAX_FONT_SCALE}
                  className="btn-secondary flex-1 px-3 py-2 disabled:opacity-50"
                  aria-label="Aumentar tamanho da fonte"
                >
                  A+
                </button>
              </div>
              <button
                type="button"
                onClick={resetFontScale}
                className="btn-icon-chip w-full"
              >
                <RotateCcw size={14} aria-hidden="true" />
                Restaurar 100%
              </button>
            </div>
          </div>

          <div className="flex justify-end">
            <button type="button" onClick={onClose} className="btn-primary">
              Concluir
            </button>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
