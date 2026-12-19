import { useMemo, useState } from 'react';
import { ChevronDown, Search, X } from 'lucide-react';
import type { FaqItem } from '../types/content';
import { normalizeSearchText } from '../lib/validators';

interface FaqSectionProps {
  readonly items: readonly FaqItem[];
}

export default function FaqSection({ items }: FaqSectionProps) {
  const [query, setQuery] = useState('');

  const filteredItems = useMemo(() => {
    const normalizedQuery = normalizeSearchText(query);
    if (normalizedQuery.length === 0) {
      return items;
    }
    return items.filter((item) => {
      const haystack = `${normalizeSearchText(item.question)} ${normalizeSearchText(item.answer)}`;
      return haystack.includes(normalizedQuery);
    });
  }, [items, query]);

  return (
    <section
      id="duvidas"
      className="section-spacing below-fold-section"
      style={{ borderTop: 'var(--border-width) solid var(--border)' }}
    >
      <div className="site-container flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <span className="badge-soft w-fit">Dúvidas frequentes</span>
          <h2>Respostas diretas para preparar sua aula</h2>
          <p className="text-muted m-0">
            Digite uma palavra (como internet, gratuito ou pen drive) para encontrar o que procura.
          </p>
        </div>

        <div className="relative max-w-xl">
          <label htmlFor="faq-search" className="sr-only">
            Buscar nas perguntas frequentes
          </label>
          <Search
            size={18}
            className="text-muted pointer-events-none absolute top-1/2 left-4 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            id="faq-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Buscar dúvida..."
            className="w-full rounded-xl py-3 pr-11 pl-11 outline-none"
            style={{
              backgroundColor: 'var(--card)',
              color: 'var(--text-primary)',
              border: 'var(--border-width) solid var(--border)',
              fontSize: 'calc(0.95rem * var(--font-scale))',
            }}
          />
          {query.length > 0 ? (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-muted absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer border-0 bg-transparent p-1"
              aria-label="Limpar busca"
            >
              <X size={18} aria-hidden="true" />
            </button>
          ) : null}
        </div>

        {filteredItems.length === 0 ? (
          <div className="surface-soft flex flex-col items-center gap-3 p-8 text-center">
            <p className="m-0 font-semibold">
              Nenhuma pergunta encontrada para &ldquo;{query.trim()}&rdquo;.
            </p>
            <p className="text-small text-muted m-0">
              Tente outro termo simples ou limpe o campo para ver todas as respostas.
            </p>
            <button type="button" onClick={() => setQuery('')} className="btn-secondary mt-1">
              Limpar busca
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {filteredItems.map((item) => (
              <details key={item.id} className="faq-item surface-card overflow-hidden">
                <summary className="flex items-center justify-between gap-4 px-5 py-4 font-bold">
                  <span>{item.question}</span>
                  <ChevronDown
                    size={20}
                    className="faq-chevron text-accent shrink-0"
                    aria-hidden="true"
                  />
                </summary>
                <div
                  className="px-5 pt-0 pb-4"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <p className="text-small m-0">{item.answer}</p>
                </div>
              </details>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
