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
      <div className="site-container flex flex-col gap-10">
        <h2>Como começar</h2>

        <ol className="m-0 grid list-none gap-6 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <li
              key={step.number}
              className="surface-card interactive-lift flex flex-col gap-3 p-6"
            >
              <span
                className="flex h-9 w-9 items-center justify-center rounded-xl font-extrabold"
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
