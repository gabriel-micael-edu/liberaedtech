import { useState } from 'react';
import { ArrowUp, Check, Copy, Mail } from 'lucide-react';
import type { EscapeRoomContent } from '../types/content';
import { copyToClipboard } from '../lib/clipboard';

interface FooterProps {
  readonly content: EscapeRoomContent;
  readonly onAnnounce: (message: string) => void;
}

export function Footer({ content, onAnnounce }: FooterProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async (): Promise<void> => {
    const ok = await copyToClipboard(content.contactEmail);
    if (ok) {
      setCopiedEmail(true);
      onAnnounce('E-mail de contato copiado.');
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } else {
      onAnnounce(`Não foi possível copiar automaticamente. E-mail: ${content.contactEmail}`);
    }
  };

  return (
    <footer
      style={{
        backgroundColor: 'var(--card)',
        borderTop: 'var(--border-width) solid var(--border)',
      }}
    >
      <div className="site-container flex flex-col gap-6 py-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
          <div className="flex max-w-xl flex-col gap-3">
            <div className="flex items-center gap-2.5">
              <img
                src="/favicon.svg"
                alt=""
                width={28}
                height={28}
                className="h-7 w-7 rounded-lg"
              />
              <span className="font-extrabold">LiberaEdTech</span>
            </div>
            <p className="text-small text-muted m-0">{content.footerInstitutional}</p>
          </div>

          <div className="flex flex-col gap-2.5">
            <p className="text-caption text-muted m-0 font-semibold">Contato direto</p>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={`mailto:${content.contactEmail}`}
                className="btn-icon-chip no-underline"
              >
                <Mail size={15} aria-hidden="true" />
                {content.contactEmail}
              </a>
              <button
                type="button"
                onClick={() => {
                  void handleCopyEmail();
                }}
                className="btn-icon-chip"
                aria-label="Copiar e-mail de contato"
              >
                {copiedEmail ? (
                  <>
                    <Check size={14} aria-hidden="true" />
                    Copiado!
                  </>
                ) : (
                  <>
                    <Copy size={14} aria-hidden="true" />
                    Copiar e-mail
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        <div
          className="flex flex-wrap items-center justify-between gap-4 pt-5"
          style={{ borderTop: 'var(--border-width) solid var(--border)' }}
        >
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href={content.storeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-small text-muted font-semibold no-underline hover:underline"
            >
              Microsoft Store ({content.storeId})
            </a>
            <a
              href={content.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-small text-muted font-semibold no-underline hover:underline"
            >
              GitHub
            </a>
            <a
              href={content.privacyPolicyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-small text-muted font-semibold no-underline hover:underline"
            >
              Política de Privacidade
            </a>
          </div>

          <a href="#topo" className="btn-icon-chip no-underline">
            <ArrowUp size={15} aria-hidden="true" />
            Voltar ao topo
          </a>
        </div>
      </div>
    </footer>
  );
}
