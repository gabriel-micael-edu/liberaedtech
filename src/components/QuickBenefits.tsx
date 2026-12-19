import { Feather, HelpCircle, WifiOff } from 'lucide-react';
import type { BenefitIconName, BenefitItem, HelpTipId } from '../types/content';

interface QuickBenefitsProps {
  readonly benefits: readonly BenefitItem[];
  readonly onOpenHelp: (tipId: HelpTipId) => void;
}

function BenefitIcon({ name }: { readonly name: BenefitIconName }) {
  switch (name) {
    case 'wifi-off':
      return <WifiOff size={22} aria-hidden="true" />;
    case 'help-circle':
      return <HelpCircle size={22} aria-hidden="true" />;
    case 'feather':
      return <Feather size={22} aria-hidden="true" />;
  }
}

export function QuickBenefits({ benefits, onOpenHelp }: QuickBenefitsProps) {
  return (
    <section
      id="novidades"
      className="section-spacing"
      style={{ borderTop: 'var(--border-width) solid var(--border)' }}
    >
      <div className="site-container flex flex-col gap-10">
        <h2>Feito para a sala de aula</h2>

        <div className="grid gap-6 md:grid-cols-3">
          {benefits.map((item) => (
            <article
              key={item.id}
              className="surface-card interactive-lift flex flex-col gap-4 p-7"
            >
              <div className="flex items-center justify-between gap-3">
                <span
                  className="flex h-11 w-11 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: 'var(--badge-bg)',
                    color: 'var(--badge-text)',
                  }}
                >
                  <BenefitIcon name={item.icon} />
                </span>
                {item.helpTipId ? (
                  <button
                    type="button"
                    onClick={() => {
                      if (item.helpTipId) {
                        onOpenHelp(item.helpTipId);
                      }
                    }}
                    className="help-dot-btn"
                    aria-label={item.helpTipLabel ?? `Ajuda sobre ${item.title}`}
                  >
                    <HelpCircle size={16} aria-hidden="true" />
                  </button>
                ) : null}
              </div>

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
