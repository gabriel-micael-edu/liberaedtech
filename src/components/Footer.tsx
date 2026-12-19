import { ArrowUp, Check, Copy, Mail } from 'lucide-react';
import type { EcosystemItem, EscapeRoomContent } from '../types/content';
import { useCopyFeedback } from '../lib/useCopyFeedback';

interface FooterProps {
  readonly content: EscapeRoomContent;
  readonly ecosystemItems: readonly EcosystemItem[];
  readonly onAnnounce: (message: string) => void;
}

export function Footer({ content, ecosystemItems, onAnnounce }: FooterProps) {
  const { copied: copiedEmail, copy: copyEmail } = useCopyFeedback(onAnnounce);

  const handleCopyEmail = async (): Promise<void> => {
    await copyEmail(
      content.contactEmail,
      'E-mail de contato copiado.',
      `Não foi possível copiar automaticamente. E-mail: ${content.contactEmail}`,
    );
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
              Escape Room ({content.storeId})
            </a>
            {ecosystemItems.map((item) => (
              <a
                key={item.id}
                href={item.storeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-small text-muted font-semibold no-underline hover:underline"
              >
                {item.name} ({item.storeId})
              </a>
            ))}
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
              Privacidade — Escape Room
            </a>
            {ecosystemItems.map((item) => (
              <a
                key={`${item.id}-privacy`}
                href={item.privacyPolicyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-small text-muted font-semibold no-underline hover:underline"
              >
                Privacidade — {item.name}
              </a>
            ))}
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
