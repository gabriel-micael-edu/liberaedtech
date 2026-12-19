import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import ecosystemRaw from './data/ecosystem.json' with { type: 'json' };
import escapeRoomRaw from './data/escapeRoom3.json' with { type: 'json' };
import faqRaw from './data/faq.json' with { type: 'json' };
import helpTipsRaw from './data/helpTips.json' with { type: 'json' };
import { AccessibilityBar } from './components/AccessibilityBar';
import { CursorRing } from './components/CursorRing';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HelpTooltipModal } from './components/HelpTooltipModal';
import { Hero } from './components/Hero';
import { HowToStart } from './components/HowToStart';
import { InclusionSection } from './components/InclusionSection';
import { QuickBenefits } from './components/QuickBenefits';
import { SectionSkeleton } from './components/SectionSkeleton';
import {
  applyAccessibilityPreferences,
  loadAccessibilityPreferences,
  saveAccessibilityPreferences,
} from './lib/accessibility';
import {
  isEcosystemList,
  isEscapeRoomContent,
  isFaqList,
  isHelpTipList,
} from './lib/validators';
import type { HelpTipId, ModalState } from './types/content';
import type { AccessibilityPreferences } from './types/preferences';

const InteractiveTour = lazy(() => import('./components/InteractiveTour'));
const FaqSection = lazy(() => import('./components/FaqSection'));
const EcosystemSection = lazy(() => import('./components/EcosystemSection'));
const LightboxModal = lazy(() => import('./components/LightboxModal'));

if (!isEscapeRoomContent(escapeRoomRaw)) {
  throw new Error('Dados principais do Escape Room 3.0 inválidos.');
}
if (!isHelpTipList(helpTipsRaw)) {
  throw new Error('Lista de ajudas rápidas inválida.');
}
if (!isFaqList(faqRaw)) {
  throw new Error('Lista de perguntas frequentes inválida.');
}
if (!isEcosystemList(ecosystemRaw)) {
  throw new Error('Lista do ecossistema inválida.');
}

const content = escapeRoomRaw;
const helpTips = helpTipsRaw;
const faqItems = faqRaw;
const ecosystemItems = ecosystemRaw;

export function App() {
  const [preferences, setPreferences] = useState<AccessibilityPreferences>(() =>
    loadAccessibilityPreferences(),
  );
  const [modal, setModal] = useState<ModalState>({ kind: 'none' });
  const [announcement, setAnnouncement] = useState('');
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    applyAccessibilityPreferences(preferences);
    saveAccessibilityPreferences(preferences);
  }, [preferences]);

  const helpTipsMap = useMemo(() => {
    const map = new Map<HelpTipId, (typeof helpTips)[number]>();
    for (const tip of helpTips) {
      map.set(tip.id, tip);
    }
    return map;
  }, []);

  const announce = useCallback((message: string): void => {
    setAnnouncement('');
    window.requestAnimationFrame(() => setAnnouncement(message));
  }, []);

  const rememberFocusAndOpen = useCallback((next: ModalState): void => {
    if (document.activeElement instanceof HTMLElement) {
      lastFocusedRef.current = document.activeElement;
    }
    setModal(next);
  }, []);

  const closeModal = useCallback((): void => {
    setModal({ kind: 'none' });
    const prev = lastFocusedRef.current;
    lastFocusedRef.current = null;
    if (prev) {
      window.requestAnimationFrame(() => prev.focus());
    }
  }, []);

  const handleToggleTheme = useCallback((): void => {
    setPreferences((prev) => {
      const nextTheme = prev.theme === 'dark' ? 'light' : 'dark';
      announce(nextTheme === 'dark' ? 'Tema escuro ativado.' : 'Tema claro ativado.');
      return { ...prev, theme: nextTheme };
    });
  }, [announce]);

  const handleOpenHelp = useCallback(
    (tipId: HelpTipId): void => {
      rememberFocusAndOpen({ kind: 'help', tipId });
    },
    [rememberFocusAndOpen],
  );

  const handleOpenLightbox = useCallback(
    (src: string, alt: string, caption: string): void => {
      rememberFocusAndOpen({ kind: 'lightbox', src, alt, caption });
    },
    [rememberFocusAndOpen],
  );

  const handleOpenAccessibility = useCallback((): void => {
    rememberFocusAndOpen({ kind: 'accessibility' });
  }, [rememberFocusAndOpen]);

  const activeHelpTip =
    modal.kind === 'help' ? (helpTipsMap.get(modal.tipId) ?? null) : null;

  return (
    <>
      <a href="#conteudo-principal" className="skip-link">
        Pular para o conteúdo principal
      </a>

      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>

      <CursorRing enabled={preferences.cursorHighlight} />

      <Header
        theme={preferences.theme}
        storeUrl={content.storeUrl}
        onToggleTheme={handleToggleTheme}
        onOpenAccessibility={handleOpenAccessibility}
      />

      <main id="conteudo-principal">
        <Hero
          content={content}
          theme={preferences.theme}
          onOpenHelp={handleOpenHelp}
          onOpenLightbox={handleOpenLightbox}
          onAnnounce={announce}
        />

        <QuickBenefits benefits={content.benefits} onOpenHelp={handleOpenHelp} />

        <Suspense fallback={<SectionSkeleton label="Carregando tour pelas telas..." />}>
          <InteractiveTour
            tabs={content.tourTabs}
            simulatorTeam={content.simulatorTeam}
            teams={content.teams}
            onOpenHelp={handleOpenHelp}
            onOpenLightbox={handleOpenLightbox}
            onAnnounce={announce}
          />
        </Suspense>

        <HowToStart steps={content.steps} />

        <InclusionSection
          items={content.inclusionItems}
          onOpenAccessibility={handleOpenAccessibility}
        />

        <Suspense fallback={<SectionSkeleton label="Carregando perguntas frequentes..." />}>
          <FaqSection items={faqItems} />
        </Suspense>

        <Suspense fallback={<SectionSkeleton label="Carregando SintelAula..." />}>
          <EcosystemSection
            items={ecosystemItems}
            onOpenHelp={handleOpenHelp}
            onOpenLightbox={handleOpenLightbox}
            onAnnounce={announce}
          />
        </Suspense>
      </main>

      <Footer
        content={content}
        ecosystemItems={ecosystemItems}
        onAnnounce={announce}
      />

      <HelpTooltipModal tip={activeHelpTip} onClose={closeModal} />

      <AccessibilityBar
        isOpen={modal.kind === 'accessibility'}
        preferences={preferences}
        onChange={setPreferences}
        onClose={closeModal}
        onAnnounce={announce}
      />

      {modal.kind === 'lightbox' ? (
        <Suspense fallback={null}>
          <LightboxModal
            isOpen
            src={modal.src}
            alt={modal.alt}
            caption={modal.caption}
            onClose={closeModal}
          />
        </Suspense>
      ) : null}
    </>
  );
}
