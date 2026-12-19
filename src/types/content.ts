export type HelpTipId =
  | 'store-id'
  | 'sintelaula-store-id'
  | 'modo-sem-midia'
  | 'simulador-vivo'
  | 'tour-tela-inicial'
  | 'tour-painel-senhas'
  | 'tour-configuracoes'
  | 'tour-personalizacao'
  | 'tour-acessibilidade';

export type BenefitIconName = 'wifi-off' | 'help-circle' | 'feather';

export type InclusionIconName = 'contrast' | 'type' | 'hand' | 'mouse-pointer';

export interface HelpTipItem {
  readonly id: HelpTipId;
  readonly title: string;
  readonly summary: string;
  readonly steps: readonly string[];
  readonly tip: string;
}

export interface BenefitItem {
  readonly id: string;
  readonly icon: BenefitIconName;
  readonly title: string;
  readonly description: string;
  readonly helpTipId?: HelpTipId;
  readonly helpTipLabel?: string;
}

export interface TourTabItem {
  readonly id: string;
  readonly label: string;
  readonly title: string;
  readonly bullets: readonly string[];
  readonly classroomTip: string;
  readonly imageFile: string;
  readonly imageAlt: string;
  readonly helpTipId: HelpTipId;
  readonly hasSimulator?: boolean;
}

export interface TeamPreviewConfig {
  readonly id: string;
  readonly name: string;
  readonly colorHex: string;
  readonly defaultPassword: string;
}

export interface FaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

export interface SintelAulaTabItem {
  readonly id: string;
  readonly label: string;
  readonly title: string;
  readonly description: string;
  readonly imageFile: string;
  readonly imageAlt: string;
}

export interface EcosystemItem {
  readonly id: string;
  readonly name: string;
  readonly subtitle: string;
  readonly badge: string;
  readonly headline: string;
  readonly description: string;
  readonly storeId: string;
  readonly storeUrl: string;
  readonly privacyPolicyUrl: string;
  readonly highlights: readonly string[];
  readonly tabs: readonly SintelAulaTabItem[];
}

export interface StepItem {
  readonly number: number;
  readonly title: string;
  readonly description: string;
}

export interface InclusionItem {
  readonly id: string;
  readonly icon: InclusionIconName;
  readonly title: string;
  readonly description: string;
}

export interface EscapeRoomContent {
  readonly appName: string;
  readonly version: string;
  readonly storeId: string;
  readonly storeUrl: string;
  readonly contactEmail: string;
  readonly githubUrl: string;
  readonly linkedinUrl: string;
  readonly privacyPolicyUrl: string;
  readonly institutionalLine: string;
  readonly footerInstitutional: string;
  readonly hero: {
    readonly tag: string;
    readonly title: string;
    readonly subtitle: string;
    readonly primaryCta: string;
    readonly secondaryCta: string;
    readonly screenshotCaption: string;
    readonly lightImageFile: string;
    readonly lightImageAlt: string;
    readonly darkImageFile: string;
    readonly darkImageAlt: string;
  };
  readonly benefits: readonly BenefitItem[];
  readonly tourTabs: readonly TourTabItem[];
  readonly teams: readonly TeamPreviewConfig[];
  readonly simulatorTeam: TeamPreviewConfig;
  readonly steps: readonly StepItem[];
  readonly inclusionItems: readonly InclusionItem[];
}

export type SimulatorFeedbackState =
  | { readonly kind: 'idle' }
  | { readonly kind: 'correct'; readonly message: string }
  | { readonly kind: 'error'; readonly message: string }
  | { readonly kind: 'info'; readonly message: string };

export type ModalState =
  | { readonly kind: 'none' }
  | { readonly kind: 'help'; readonly tipId: HelpTipId }
  | { readonly kind: 'lightbox'; readonly src: string; readonly alt: string; readonly caption: string }
  | { readonly kind: 'accessibility' };
