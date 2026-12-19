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
      <div className="site-container flex flex-col gap-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-2">
            <span className="badge-soft w-fit">Acessibilidade</span>
            <h2>Educação inclusiva na prática</h2>
            <p className="text-muted m-0">
              Recursos reais integrados ao programa para acolher todos os estudantes e docentes.
            </p>
          </div>
          <button type="button" onClick={onOpenAccessibility} className="btn-primary">
            <Accessibility size={18} aria-hidden="true" />
            Testar acessibilidade neste site agora
          </button>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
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
              <div className="flex flex-col gap-1.5">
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
