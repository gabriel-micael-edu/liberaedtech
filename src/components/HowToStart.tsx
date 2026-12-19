import type { StepItem } from '../types/content';

interface HowToStartProps {
  readonly steps: readonly StepItem[];
}

export function HowToStart({ steps }: HowToStartProps) {
  return (
    <section
      className="section-spacing"
      style={{ borderTop: 'var(--border-width) solid var(--border)' }}
    >
      <div className="site-container flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <span className="badge-soft w-fit">Passo a passo</span>
          <h2>Pronto para sua próxima aula</h2>
          <p className="text-muted m-0">
            Quatro passos simples para sair do download e aplicar com a turma.
          </p>
        </div>

        <ol className="m-0 grid list-none gap-5 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <li
              key={step.number}
              className="surface-card interactive-lift flex flex-col gap-3 p-6"
            >
              <span
                className="flex h-10 w-10 items-center justify-center rounded-xl font-extrabold"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-contrast)',
                }}
                aria-hidden="true"
              >
                {step.number}
              </span>
              <h3>{step.title}</h3>
              <p className="text-small text-muted m-0">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
