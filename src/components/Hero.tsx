import { useEffect, useState } from 'react';
import { ArrowDown, ArrowRight, Check, Copy, Download, HelpCircle, Moon, Sun } from 'lucide-react';
import type { EscapeRoomContent, HelpTipId } from '../types/content';
import type { ThemeMode } from '../types/preferences';
import { useCopyFeedback } from '../lib/useCopyFeedback';
import { ScreenshotFrame } from './ScreenshotFrame';

interface HeroProps {
  readonly content: EscapeRoomContent;
  readonly theme: ThemeMode;
  readonly onOpenHelp: (tipId: HelpTipId) => void;
  readonly onOpenLightbox: (src: string, alt: string, caption: string) => void;
  readonly onAnnounce: (message: string) => void;
}

export function Hero({
  content,
  theme,
  onOpenHelp,
  onOpenLightbox,
  onAnnounce,
}: HeroProps) {
  const [previewTheme, setPreviewTheme] = useState<ThemeMode>(theme);
  const { copied: copiedId, copy: copyStoreId } = useCopyFeedback(onAnnounce);

  useEffect(() => {
    setPreviewTheme(theme);
  }, [theme]);

  const activeImage =
    previewTheme === 'dark' ? content.hero.darkImageFile : content.hero.lightImageFile;
  const activeAlt =
    previewTheme === 'dark' ? content.hero.darkImageAlt : content.hero.lightImageAlt;

  const handleCopyStoreId = async (): Promise<void> => {
    await copyStoreId(
      content.storeId,
      `Store ID ${content.storeId} copiado.`,
      `Não foi possível copiar automaticamente. Selecione o código ${content.storeId}.`,
    );
  };

  return (
    <section id="topo" className="site-container section-spacing">
      <div className="grid items-center gap-10 lg:grid-cols-12">
        <div className="flex flex-col items-start gap-5 lg:col-span-6">
          <span className="badge-soft">{content.hero.tag}</span>

          <h1>{content.hero.title}</h1>

          <p className="text-muted m-0" style={{ fontSize: 'calc(1.08rem * var(--font-scale))' }}>
            {content.hero.subtitle}
          </p>

          <div className="flex w-full flex-wrap items-center gap-3 pt-1">
            <a
              href={content.storeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <Download size={18} aria-hidden="true" />
              {content.hero.primaryCta}
            </a>
            <a href="#como-funciona" className="btn-secondary">
              <ArrowDown size={18} aria-hidden="true" />
              {content.hero.secondaryCta}
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <span className="text-small text-muted">
              Store ID: <strong style={{ color: 'var(--text-primary)' }}>{content.storeId}</strong>
            </span>
            <button
              type="button"
              onClick={() => {
                void handleCopyStoreId();
              }}
              className="btn-icon-chip"
              aria-label={`Copiar Store ID ${content.storeId}`}
            >
              {copiedId ? (
                <>
                  <Check size={14} aria-hidden="true" />
                  Copiado!
                </>
              ) : (
                <>
                  <Copy size={14} aria-hidden="true" />
                  Copiar ID
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => onOpenHelp('store-id')}
              className="help-dot-btn"
              aria-label="Como buscar pelo Store ID na Microsoft Store"
            >
              <HelpCircle size={16} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-3 lg:col-span-6">
          <div className="flex items-center justify-end gap-2">
            <span className="text-caption text-muted">Prévia da tela inicial:</span>
            <div
              className="inline-flex rounded-xl p-1"
              style={{
                backgroundColor: 'var(--surface-soft)',
                border: 'var(--border-width) solid var(--border)',
              }}
              role="group"
              aria-label="Alternar prévia entre tema claro e escuro"
            >
              <button
                type="button"
                onClick={() => setPreviewTheme('light')}
                aria-pressed={previewTheme === 'light'}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border-0 px-3 py-1.5 text-xs font-semibold transition-opacity duration-150"
                style={{
                  backgroundColor: previewTheme === 'light' ? 'var(--card)' : 'transparent',
                  color: 'var(--text-primary)',
                }}
              >
                <Sun size={14} aria-hidden="true" />
                Claro
              </button>
              <button
                type="button"
                onClick={() => setPreviewTheme('dark')}
                aria-pressed={previewTheme === 'dark'}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border-0 px-3 py-1.5 text-xs font-semibold transition-opacity duration-150"
                style={{
                  backgroundColor: previewTheme === 'dark' ? 'var(--card)' : 'transparent',
                  color: 'var(--text-primary)',
                }}
              >
                <Moon size={14} aria-hidden="true" />
                Escuro
              </button>
            </div>
          </div>

          <ScreenshotFrame
            src={activeImage}
            alt={activeAlt}
            caption={content.hero.screenshotCaption}
            priority
            fallbackTitle="Escape Room (Oficial) 3.0 — Tela Inicial"
            onOpenLightbox={() =>
              onOpenLightbox(activeImage, activeAlt, content.hero.screenshotCaption)
            }
          />
        </div>
      </div>

      <div
        className="mt-10 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 rounded-2xl px-5 py-3.5 text-center"
        style={{
          backgroundColor: 'var(--surface-soft)',
          border: 'var(--border-width) solid var(--border)',
        }}
      >
        <p className="text-small text-muted m-0 max-w-none font-medium">
          {content.institutionalLine}
        </p>
        <a
          href="#sintelaula"
          className="text-small text-accent inline-flex items-center gap-1 font-semibold no-underline hover:underline"
        >
          Conheça também o SintelAula
          <ArrowRight size={14} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
