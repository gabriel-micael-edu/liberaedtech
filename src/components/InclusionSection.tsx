import { Accessibility, Contrast, Hand, MousePointerClick, Type } from 'lucide-react';
import type { InclusionIconName, InclusionItem } from '../types/content';

interface InclusionSectionProps {
  readonly items: readonly InclusionItem[];
  readonly onOpenAccessibility: () => void;
}

function InclusionIcon({ name }: { readonly name: InclusionIconName }) {
  switch (name) {
    case 'contrast':
      return <Contrast size={22} aria-hidden="true" />;
    case 'type':
      return <Type size={22} aria-hidden="true" />;
    case 'hand':
      return <Hand size={22} aria-hidden="true" />;
    case 'mouse-pointer':
      return <MousePointerClick size={22} aria-hidden="true" />;
  }
}

export function InclusionSection({ items, onOpenAccessibility }: InclusionSectionProps) {
  return (
    <section
      id="acessibilidade"
      className="section-spacing below-fold-section"
      style={{ borderTop: 'var(--border-width) solid var(--border)' }}
    >
      <div className="site-container flex flex-col gap-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2>Acessibilidade integrada</h2>
          <button type="button" onClick={onOpenAccessibility} className="btn-secondary">
            <Accessibility size={18} aria-hidden="true" />
            Testar neste site
          </button>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {items.map((item) => (
            <article
              key={item.id}
              className="surface-card interactive-lift flex items-start gap-4 p-6"
            >
              <span
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                style={{
                  backgroundColor: 'var(--badge-bg)',
                  color: 'var(--badge-text)',
                }}
              >
                <InclusionIcon name={item.icon} />
              </span>
              <div className="flex flex-col gap-1">
                <h3>{item.title}</h3>
                <p className="text-small text-muted m-0">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
