import { useEffect, useState } from 'react';
import { Accessibility, Download, Menu, Moon, Sun, X } from 'lucide-react';
import type { ThemeMode } from '../types/preferences';

interface HeaderProps {
  readonly theme: ThemeMode;
  readonly storeUrl: string;
  readonly onToggleTheme: () => void;
  readonly onOpenAccessibility: () => void;
}

const NAV_LINKS: readonly { readonly href: string; readonly label: string }[] = [
  { href: '#como-funciona', label: 'Escape Room' },
  { href: '#sintelaula', label: 'SintelAula' },
  { href: '#acessibilidade', label: 'Acessibilidade' },
  { href: '#duvidas', label: 'Dúvidas' },
];

export function Header({
  theme,
  storeUrl,
  onToggleTheme,
  onOpenAccessibility,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    const handleResize = (): void => {
      if (window.innerWidth >= 640) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [menuOpen]);

  const handleCloseMenu = (): void => {
    setMenuOpen(false);
  };

  return (
    <header
      className="sticky top-0 z-40"
      style={{
        backgroundColor: 'var(--header-bg)',
        borderBottom: 'var(--border-width) solid var(--border)',
      }}
    >
      <div className="site-container flex min-h-16 flex-wrap items-center justify-between gap-x-3 gap-y-2 py-2.5">
        <a
          href="#topo"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap no-underline"
          style={{ color: 'var(--text-primary)' }}
          aria-label="LiberaEdTech — Voltar ao início"
        >
          <img
            src="/favicon.svg"
            alt=""
            width={32}
            height={32}
            className="h-8 w-8 shrink-0 rounded-lg"
          />
          <span className="flex items-center gap-2">
            <span className="font-extrabold tracking-tight" style={{ fontSize: 'calc(1rem * min(var(--font-scale), 1.25))' }}>
              LiberaEdTech
            </span>
            <span
              className="hidden rounded-full px-2 py-0.5 text-xs font-semibold sm:inline-flex"
              style={{
                backgroundColor: 'var(--badge-bg)',
                color: 'var(--badge-text)',
                border: 'var(--border-width) solid var(--border)',
              }}
            >
              Escape Room 3.0
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-4 whitespace-nowrap lg:flex xl:gap-5" aria-label="Navegação principal">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-semibold whitespace-nowrap no-underline transition-opacity duration-150 hover:opacity-75"
              style={{
                color: 'var(--text-secondary)',
                fontSize: 'calc(0.9rem * min(var(--font-scale), 1.25))',
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-2 whitespace-nowrap sm:flex">
          <button
            type="button"
            onClick={onOpenAccessibility}
            className="btn-icon-chip whitespace-nowrap"
            aria-label="Abrir painel de acessibilidade"
          >
            <Accessibility size={16} aria-hidden="true" />
            <span className="hidden 2xl:inline">Acessibilidade</span>
          </button>
          <button
            type="button"
            onClick={onToggleTheme}
            className="btn-icon-chip whitespace-nowrap"
            aria-label={theme === 'dark' ? 'Mudar para tema claro' : 'Mudar para tema escuro'}
          >
            {theme === 'dark' ? (
              <Sun size={16} aria-hidden="true" />
            ) : (
              <Moon size={16} aria-hidden="true" />
            )}
            <span className="hidden 2xl:inline">Mudar tema</span>
          </button>
          <a
            href={storeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary px-4 py-2 whitespace-nowrap"
            style={{ fontSize: 'calc(0.92rem * min(var(--font-scale), 1.25))' }}
          >
            <Download size={16} aria-hidden="true" />
            Baixar grátis
          </a>
        </div>

        <div className="flex items-center gap-2 sm:hidden">
          <button
            type="button"
            onClick={onToggleTheme}
            className="btn-icon-chip px-2.5 py-2"
            aria-label={theme === 'dark' ? 'Mudar para tema claro' : 'Mudar para tema escuro'}
          >
            {theme === 'dark' ? (
              <Sun size={18} aria-hidden="true" />
            ) : (
              <Moon size={18} aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="btn-icon-chip px-2.5 py-2"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div
          id="mobile-nav-drawer"
          className="panel-enter sm:hidden"
          style={{
            backgroundColor: 'var(--card)',
            borderTop: 'var(--border-width) solid var(--border)',
          }}
        >
          <nav
            className="site-container flex flex-col gap-2 py-4"
            aria-label="Navegação principal móvel"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleCloseMenu}
                className="rounded-xl px-3 py-2.5 font-semibold no-underline"
                style={{ color: 'var(--text-primary)' }}
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2 pt-3" style={{ borderTop: 'var(--border-width) solid var(--border)' }}>
              <button
                type="button"
                onClick={() => {
                  handleCloseMenu();
                  onOpenAccessibility();
                }}
                className="btn-secondary w-full"
              >
                <Accessibility size={18} aria-hidden="true" />
                Acessibilidade
              </button>
              <a
                href={storeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleCloseMenu}
                className="btn-primary w-full"
              >
                <Download size={18} aria-hidden="true" />
                Baixar grátis
              </a>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
