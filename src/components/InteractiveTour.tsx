import { useRef, useState, type KeyboardEvent } from 'react';
import { Check, HelpCircle, Lightbulb } from 'lucide-react';
import type { HelpTipId, TeamPreviewConfig, TourTabItem } from '../types/content';
import { MiniPanelSimulator } from './MiniPanelSimulator';
import { ScreenshotFrame } from './ScreenshotFrame';

interface InteractiveTourProps {
  readonly tabs: readonly TourTabItem[];
  readonly simulatorTeam: TeamPreviewConfig;
  readonly teams: readonly TeamPreviewConfig[];
  readonly onOpenHelp: (tipId: HelpTipId) => void;
  readonly onOpenLightbox: (src: string, alt: string, caption: string) => void;
  readonly onAnnounce: (message: string) => void;
}

export default function InteractiveTour({
  tabs,
  simulatorTeam,
  teams,
  onOpenHelp,
  onOpenLightbox,
  onAnnounce,
}: InteractiveTourProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeTab = tabs[activeIndex] ?? tabs[0];
  if (!activeTab) {
    return null;
  }

  const moveFocusToIndex = (nextIndex: number): void => {
    const wrapped = (nextIndex + tabs.length) % tabs.length;
    setActiveIndex(wrapped);
    tabRefs.current[wrapped]?.focus();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number): void => {
    switch (event.key) {
      case 'ArrowRight':
        event.preventDefault();
        moveFocusToIndex(index + 1);
        break;
      case 'ArrowLeft':
        event.preventDefault();
        moveFocusToIndex(index - 1);
        break;
      case 'Home':
        event.preventDefault();
        moveFocusToIndex(0);
        break;
      case 'End':
        event.preventDefault();
        moveFocusToIndex(tabs.length - 1);
        break;
      default:
        break;
    }
  };

  return (
    <section
      id="como-funciona"
      className="section-spacing"
      style={{ borderTop: 'var(--border-width) solid var(--border)' }}
    >
      <div className="site-container flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <span className="badge-soft w-fit">Tour guiado</span>
          <h2>Veja cada tela do programa por dentro</h2>
          <p className="text-muted m-0">
            Navegue pelas abas abaixo para conhecer os recursos reais. Clique em qualquer captura
            para ampliar.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Telas do Escape Room (Oficial) 3.0"
          className="flex gap-2 overflow-x-auto pb-2"
          style={{ scrollSnapType: 'x proximity' }}
        >
          {tabs.map((tab, index) => {
            const selected = index === activeIndex;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                id={`tour-tab-${tab.id}`}
                aria-selected={selected}
                aria-controls={`tour-panel-${tab.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveIndex(index)}
                onKeyDown={(event) => handleKeyDown(event, index)}
                className="shrink-0 cursor-pointer rounded-xl px-4 py-2.5 font-semibold whitespace-nowrap transition-opacity duration-150"
                style={{
                  scrollSnapAlign: 'start',
                  backgroundColor: selected ? 'var(--accent)' : 'var(--surface-soft)',
                  color: selected ? 'var(--accent-contrast)' : 'var(--text-primary)',
                  border: 'var(--border-width) solid var(--border)',
                  fontSize: 'calc(0.9rem * var(--font-scale))',
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div
          key={activeTab.id}
          role="tabpanel"
          id={`tour-panel-${activeTab.id}`}
          aria-labelledby={`tour-tab-${activeTab.id}`}
          className="panel-enter flex flex-col gap-6"
        >
          <div className="surface-card grid items-center gap-8 p-5 sm:p-7 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ScreenshotFrame
                src={activeTab.imageFile}
                alt={activeTab.imageAlt}
                caption={`${activeTab.label} — clique na imagem para ampliar.`}
                fallbackTitle={activeTab.label}
                onOpenLightbox={() =>
                  onOpenLightbox(activeTab.imageFile, activeTab.imageAlt, activeTab.label)
                }
              />
            </div>

            <div className="flex flex-col gap-4 lg:col-span-5">
              <div className="flex items-start justify-between gap-3">
                <h3>{activeTab.title}</h3>
                <button
                  type="button"
                  onClick={() => onOpenHelp(activeTab.helpTipId)}
                  className="help-dot-btn"
                  aria-label={`Abrir ajuda rápida sobre ${activeTab.label}`}
                >
                  <HelpCircle size={16} aria-hidden="true" />
                </button>
              </div>

              <ul className="m-0 flex list-none flex-col gap-3 p-0">
                {activeTab.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5">
                    <span
                      className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                      style={{
                        backgroundColor: 'var(--badge-bg)',
                        color: 'var(--badge-text)',
                      }}
                    >
                      <Check size={13} aria-hidden="true" />
                    </span>
                    <span className="text-small text-muted">{bullet}</span>
                  </li>
                ))}
              </ul>

              {activeTab.id === 'painel-senhas' ? (
                <div className="flex flex-wrap gap-2 pt-1" aria-label="Cores das 6 equipes">
                  {teams.map((team) => (
                    <span
                      key={team.id}
                      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold"
                      style={{
                        backgroundColor: 'var(--surface-soft)',
                        color: 'var(--text-primary)',
                        border: 'var(--border-width) solid var(--border)',
                      }}
                    >
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: team.colorHex }}
                        aria-hidden="true"
                      />
                      {team.name}
                    </span>
                  ))}
                </div>
              ) : null}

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
                  <strong>Dica de sala de aula:</strong> {activeTab.classroomTip}
                </p>
              </div>
            </div>
          </div>

          {activeTab.hasSimulator ? (
            <MiniPanelSimulator team={simulatorTeam} onAnnounce={onAnnounce} />
          ) : null}
        </div>
      </div>
    </section>
  );
}
