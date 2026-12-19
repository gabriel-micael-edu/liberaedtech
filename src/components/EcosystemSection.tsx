import { useRef, useState, type KeyboardEvent } from 'react';
import {
  Check,
  Copy,
  Download,
  FileText,
  HelpCircle,
} from 'lucide-react';
import type { EcosystemItem, HelpTipId } from '../types/content';
import { useCopyFeedback } from '../lib/useCopyFeedback';
import { ScreenshotFrame } from './ScreenshotFrame';

interface EcosystemSectionProps {
  readonly items: readonly EcosystemItem[];
  readonly onOpenHelp: (tipId: HelpTipId) => void;
  readonly onOpenLightbox: (src: string, alt: string, caption: string) => void;
  readonly onAnnounce: (message: string) => void;
}

function SintelAulaShowcase({
  item,
  onOpenHelp,
  onOpenLightbox,
  onAnnounce,
}: {
  readonly item: EcosystemItem;
  readonly onOpenHelp: (tipId: HelpTipId) => void;
  readonly onOpenLightbox: (src: string, alt: string, caption: string) => void;
  readonly onAnnounce: (message: string) => void;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const { copied, copy } = useCopyFeedback(onAnnounce);

  const activeTab = item.tabs[activeIndex] ?? item.tabs[0];
  if (!activeTab) {
    return null;
  }

  const moveFocusToIndex = (nextIndex: number): void => {
    const wrapped = (nextIndex + item.tabs.length) % item.tabs.length;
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
        moveFocusToIndex(item.tabs.length - 1);
        break;
      default:
        break;
    }
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2.5">
        <h2 id={`${item.id}-heading`}>
          {item.name} — {item.headline}
        </h2>
        <p className="text-muted m-0">
          {item.description}{' '}
          <span className="text-small" style={{ color: 'var(--accent)' }}>
            {item.highlights.join(' · ')}
          </span>
        </p>
      </div>

      <div
        role="tablist"
        aria-label={`Telas do ${item.name}`}
        className="flex gap-2 overflow-x-auto pb-1"
        style={{ scrollSnapType: 'x proximity' }}
      >
        {item.tabs.map((tab, index) => {
          const selected = index === activeIndex;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              type="button"
              role="tab"
              id={`${item.id}-tab-${tab.id}`}
              aria-selected={selected}
              aria-controls={`${item.id}-panel-${tab.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveIndex(index)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className="tab-chip shrink-0 cursor-pointer rounded-xl px-4 py-2.5 font-semibold whitespace-nowrap transition-opacity duration-150"
              style={{
                scrollSnapAlign: 'start',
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
        id={`${item.id}-panel-${activeTab.id}`}
        aria-labelledby={`${item.id}-tab-${activeTab.id}`}
        className="panel-enter surface-card grid items-center gap-8 p-5 sm:p-7 lg:grid-cols-12"
      >
        <div className="lg:col-span-7">
          <ScreenshotFrame
            src={activeTab.imageFile}
            alt={activeTab.imageAlt}
            fallbackTitle={`${item.name} — ${activeTab.label}`}
            onOpenLightbox={() =>
              onOpenLightbox(
                activeTab.imageFile,
                activeTab.imageAlt,
                `${item.name} — ${activeTab.label}`,
              )
            }
          />
        </div>

        <div className="flex min-w-0 flex-col gap-5 lg:col-span-5">
          <div className="flex flex-col gap-1.5">
            <h3>{activeTab.title}</h3>
            <p className="text-small text-muted m-0">{activeTab.description}</p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <a
              href={item.storeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <Download size={17} aria-hidden="true" />
              Baixar SintelAula
            </a>
            <a
              href={item.privacyPolicyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <FileText size={16} aria-hidden="true" />
              Privacidade
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-small text-muted">
              ID: <strong style={{ color: 'var(--text-primary)' }}>{item.storeId}</strong>
            </span>
            <button
              type="button"
              onClick={() => {
                void copy(
                  item.storeId,
                  `Store ID ${item.storeId} do SintelAula copiado.`,
                  `Não foi possível copiar automaticamente. Código: ${item.storeId}`,
                );
              }}
              className="btn-icon-chip"
              aria-label={`Copiar Store ID ${item.storeId} do SintelAula`}
            >
              {copied ? (
                <>
                  <Check size={14} aria-hidden="true" />
                  Copiado!
                </>
              ) : (
                <>
                  <Copy size={14} aria-hidden="true" />
                  Copiar
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => onOpenHelp('sintelaula-store-id')}
              className="help-dot-btn"
              aria-label="Como baixar o SintelAula pelo Store ID na Microsoft Store"
            >
              <HelpCircle size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function EcosystemSection({
  items,
  onOpenHelp,
  onOpenLightbox,
  onAnnounce,
}: EcosystemSectionProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <section
      id="sintelaula"
      className="section-spacing below-fold-section"
      style={{ borderTop: 'var(--border-width) solid var(--border)' }}
      aria-labelledby="sintelaula-heading"
    >
      <div className="site-container flex flex-col gap-12">
        {items.map((item) => (
          <SintelAulaShowcase
            key={item.id}
            item={item}
            onOpenHelp={onOpenHelp}
            onOpenLightbox={onOpenLightbox}
            onAnnounce={onAnnounce}
          />
        ))}
      </div>
    </section>
  );
}
