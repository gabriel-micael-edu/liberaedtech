import { ExternalLink, FileText } from 'lucide-react';
import type { EcosystemItem } from '../types/content';

interface EcosystemSectionProps {
  readonly items: readonly EcosystemItem[];
}

export function EcosystemSection({ items }: EcosystemSectionProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <section
      className="section-spacing"
      style={{ borderTop: 'var(--border-width) solid var(--border)' }}
      aria-labelledby="ecosystem-heading"
    >
      <div className="site-container flex flex-col gap-6">
        <div className="flex flex-col gap-1.5">
          <p className="text-caption text-muted m-0 font-semibold">Ecossistema educacional</p>
          <h2 id="ecosystem-heading" style={{ fontSize: 'calc(1.45rem * var(--font-scale))' }}>
            Mais da LiberaEdTech
          </h2>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {items.map((item) => (
            <article
              key={item.id}
              className="surface-soft flex flex-col justify-between gap-4 p-5"
            >
              <div className="flex min-w-0 flex-col gap-1">
                <p className="m-0 font-bold">{item.name}</p>
                <p className="text-caption text-accent m-0 font-semibold">{item.subtitle}</p>
                <p className="text-small text-muted m-0 mt-1">{item.description}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <a
                  href={item.storeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary px-3.5 py-2 text-xs"
                >
                  <ExternalLink size={14} aria-hidden="true" />
                  Microsoft Store
                </a>
                <a
                  href={item.privacyPolicyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-icon-chip text-xs"
                >
                  <FileText size={14} aria-hidden="true" />
                  Privacidade
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
