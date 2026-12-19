import { useEffect, useState, type FormEvent } from 'react';
import { Check, Pause, Play, Plus, RotateCcw, Undo2 } from 'lucide-react';
import type { SimulatorFeedbackState, TeamPreviewConfig } from '../types/content';

interface MiniPanelSimulatorProps {
  readonly team: TeamPreviewConfig;
  readonly onAnnounce: (message: string) => void;
}

const INITIAL_SECONDS = 50 * 60;
const PENALTY_OPTIONS: readonly number[] = [2, 3, 5];

function formatTimer(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function MiniPanelSimulator({ team, onAnnounce }: MiniPanelSimulatorProps) {
  const [secondsLeft, setSecondsLeft] = useState(INITIAL_SECONDS);
  const [addedExtraSeconds, setAddedExtraSeconds] = useState(0);
  const [lastPenaltySeconds, setLastPenaltySeconds] = useState<number | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [isSolved, setIsSolved] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [feedback, setFeedback] = useState<SimulatorFeedbackState>({ kind: 'idle' });

  useEffect(() => {
    if (!isRunning || isSolved || secondsLeft <= 0) {
      return;
    }
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [isRunning, isSolved, secondsLeft]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    if (isSolved) {
      return;
    }
    const cleaned = passwordInput.trim().toLowerCase();
    if (cleaned === team.defaultPassword.toLowerCase()) {
      setIsSolved(true);
      setIsRunning(false);
      setFeedback({ kind: 'correct', message: 'CORRETO' });
      onAnnounce('Senha correta! Cartão da Equipe Rosa travado como correto.');
    } else {
      const msg = 'Senha errada. Você deve ter errado nas pistas ou contas.';
      setFeedback({ kind: 'error', message: msg });
      onAnnounce(msg);
    }
  };

  const handlePenalty = (minutes: number): void => {
    if (isSolved) {
      return;
    }
    const delta = minutes * 60;
    setSecondsLeft((prev) => Math.max(0, prev - delta));
    setLastPenaltySeconds(delta);
    const msg = `Penalidade de ${minutes} min aplicada.`;
    setFeedback({ kind: 'info', message: msg });
    onAnnounce(msg);
  };

  const handleAddMinute = (): void => {
    if (isSolved) {
      return;
    }
    setSecondsLeft((prev) => prev + 60);
    setAddedExtraSeconds((prev) => prev + 60);
    const msg = '1 minuto adicionado ao cronômetro.';
    setFeedback({ kind: 'info', message: msg });
    onAnnounce(msg);
  };

  const handleRevert = (): void => {
    if (addedExtraSeconds > 0) {
      setSecondsLeft((prev) => Math.max(0, prev - addedExtraSeconds));
      setAddedExtraSeconds(0);
      setFeedback({ kind: 'info', message: 'Tempo extra removido.' });
      onAnnounce('Tempo extra removido.');
    } else if (lastPenaltySeconds !== null) {
      setSecondsLeft((prev) => prev + lastPenaltySeconds);
      setLastPenaltySeconds(null);
      setFeedback({ kind: 'info', message: 'Última penalidade revertida.' });
      onAnnounce('Última penalidade revertida.');
    }
  };

  const handleReset = (): void => {
    setSecondsLeft(INITIAL_SECONDS);
    setAddedExtraSeconds(0);
    setLastPenaltySeconds(null);
    setIsRunning(false);
    setIsSolved(false);
    setPasswordInput('');
    setFeedback({ kind: 'idle' });
    onAnnounce('Simulador reiniciado para 50:00.');
  };

  const canRevert = addedExtraSeconds > 0 || lastPenaltySeconds !== null;

  return (
    <div className="surface-soft p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-caption text-muted m-0 font-semibold">Teste rápido sem baixar</p>
          <h3 className="m-0">Experimente um cartão do Painel de Senhas</h3>
        </div>
        <span className="badge-soft">Senha de teste: {team.defaultPassword}</span>
      </div>

      <div
        className="surface-card mx-auto flex max-w-md flex-col gap-4 overflow-hidden p-5 text-center"
        style={{ borderTop: `5px solid ${team.colorHex}` }}
      >
        <div className="flex items-center justify-center gap-2">
          <span
            className="h-3.5 w-3.5 rounded-full"
            style={{ backgroundColor: team.colorHex }}
            aria-hidden="true"
          />
          <span className="font-extrabold tracking-wide uppercase" style={{ color: team.colorHex }}>
            {team.name}
          </span>
        </div>

        <form onSubmit={handleSubmit} className="flex gap-2">
          <label htmlFor="sim-password" className="sr-only">
            Digite a senha da {team.name}
          </label>
          <input
            id="sim-password"
            type="text"
            value={passwordInput}
            onChange={(event) => setPasswordInput(event.target.value)}
            disabled={isSolved}
            placeholder="Digite a senha..."
            autoComplete="off"
            className="min-w-0 flex-1 rounded-xl px-3.5 py-2.5 text-sm outline-none"
            style={{
              backgroundColor: 'var(--surface-soft)',
              color: 'var(--text-primary)',
              border: 'var(--border-width) solid var(--border)',
            }}
          />
          <button
            type="submit"
            disabled={isSolved}
            className="btn-primary px-3.5 py-2.5 disabled:opacity-50"
            aria-label="Verificar senha de teste"
          >
            <Check size={18} aria-hidden="true" />
          </button>
        </form>

        <div className="flex flex-wrap items-center justify-center gap-2">
          {PENALTY_OPTIONS.map((minutes) => (
            <button
              key={minutes}
              type="button"
              onClick={() => handlePenalty(minutes)}
              disabled={isSolved}
              className="btn-icon-chip disabled:opacity-50"
            >
              -{minutes}m
            </button>
          ))}
        </div>

        <p
          className="m-0 font-extrabold tabular-nums"
          style={{
            fontSize: 'calc(2.35rem * var(--font-scale))',
            lineHeight: 1.1,
            color: 'var(--text-primary)',
          }}
          aria-label={`Cronômetro ${formatTimer(secondsLeft)}`}
        >
          {formatTimer(secondsLeft)}
        </p>

        <div className="min-h-6" aria-live="polite">
          {feedback.kind === 'correct' ? (
            <span className="badge-soft font-bold">{feedback.message}</span>
          ) : null}
          {feedback.kind === 'error' ? (
            <p
              className="text-small m-0 rounded-lg px-3 py-1.5 font-semibold"
              style={{
                backgroundColor: 'var(--danger-bg)',
                color: 'var(--danger-text)',
                border: 'var(--border-width) solid var(--danger-border)',
              }}
            >
              {feedback.message}
            </p>
          ) : null}
          {feedback.kind === 'info' ? (
            <p className="text-caption text-muted m-0 font-medium">{feedback.message}</p>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setIsRunning((prev) => !prev)}
            disabled={isSolved || secondsLeft === 0}
            className="btn-icon-chip whitespace-nowrap disabled:opacity-50"
          >
            {isRunning ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
            {isRunning ? 'Pausar' : 'Iniciar'}
          </button>
          <button
            type="button"
            onClick={handleAddMinute}
            disabled={isSolved}
            className="btn-icon-chip whitespace-nowrap disabled:opacity-50"
          >
            <Plus size={14} aria-hidden="true" />
            Tempo
          </button>
          <button
            type="button"
            onClick={handleRevert}
            disabled={!canRevert}
            className="btn-icon-chip whitespace-nowrap disabled:opacity-50"
          >
            <Undo2 size={14} aria-hidden="true" />
            Reverter
          </button>
          <button type="button" onClick={handleReset} className="btn-icon-chip whitespace-nowrap">
            <RotateCcw size={14} aria-hidden="true" />
            Reiniciar
          </button>
        </div>
      </div>
    </div>
  );
}
