import {
  DEFAULT_FONT_SCALE,
  MAX_FONT_SCALE,
  MIN_FONT_SCALE,
  type AccessibilityPreferences,
  type ContrastMode,
  type ThemeMode,
} from '../types/preferences';
import type {
  BenefitIconName,
  BenefitItem,
  EcosystemItem,
  EscapeRoomContent,
  FaqItem,
  HelpTipId,
  HelpTipItem,
  InclusionIconName,
  InclusionItem,
  SintelAulaTabItem,
  StepItem,
  TeamPreviewConfig,
  TourTabItem,
} from '../types/content';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.length > 0;
}

function isStringArray(value: unknown): value is readonly string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string');
}

const HELP_TIP_IDS: ReadonlySet<string> = new Set<HelpTipId>([
  'store-id',
  'sintelaula-store-id',
  'modo-sem-midia',
  'simulador-vivo',
  'tour-tela-inicial',
  'tour-painel-senhas',
  'tour-configuracoes',
  'tour-personalizacao',
  'tour-acessibilidade',
]);

const BENEFIT_ICONS: ReadonlySet<string> = new Set<BenefitIconName>([
  'wifi-off',
  'help-circle',
  'feather',
]);

const INCLUSION_ICONS: ReadonlySet<string> = new Set<InclusionIconName>([
  'contrast',
  'type',
  'hand',
  'mouse-pointer',
]);

export function isThemeMode(value: unknown): value is ThemeMode {
  return value === 'light' || value === 'dark';
}

export function isContrastMode(value: unknown): value is ContrastMode {
  return value === 'normal' || value === 'high';
}

export function clampFontScale(value: number): number {
  if (!Number.isFinite(value)) {
    return DEFAULT_FONT_SCALE;
  }
  const clamped = Math.min(MAX_FONT_SCALE, Math.max(MIN_FONT_SCALE, value));
  return Math.round(clamped * 100) / 100;
}

export function parsePreferences(
  raw: string | null,
  fallbackTheme: ThemeMode,
): AccessibilityPreferences {
  const defaults: AccessibilityPreferences = {
    theme: fallbackTheme,
    contrast: 'normal',
    fontScale: DEFAULT_FONT_SCALE,
    cursorHighlight: false,
  };

  if (!raw) {
    return defaults;
  }

  try {
    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed)) {
      return defaults;
    }

    const theme: ThemeMode = isThemeMode(parsed['theme']) ? parsed['theme'] : fallbackTheme;
    const contrast: ContrastMode = isContrastMode(parsed['contrast'])
      ? parsed['contrast']
      : 'normal';
    const fontScale =
      typeof parsed['fontScale'] === 'number'
        ? clampFontScale(parsed['fontScale'])
        : DEFAULT_FONT_SCALE;
    const cursorHighlight =
      typeof parsed['cursorHighlight'] === 'boolean' ? parsed['cursorHighlight'] : false;

    return { theme, contrast, fontScale, cursorHighlight };
  } catch {
    return defaults;
  }
}

export function isHelpTipId(value: unknown): value is HelpTipId {
  return typeof value === 'string' && HELP_TIP_IDS.has(value);
}

function isHelpTipItem(value: unknown): value is HelpTipItem {
  return (
    isRecord(value) &&
    isHelpTipId(value['id']) &&
    isNonEmptyString(value['title']) &&
    isNonEmptyString(value['summary']) &&
    isStringArray(value['steps']) &&
    isNonEmptyString(value['tip'])
  );
}

export function isHelpTipList(value: unknown): value is readonly HelpTipItem[] {
  return Array.isArray(value) && value.every(isHelpTipItem);
}

function isFaqItem(value: unknown): value is FaqItem {
  return (
    isRecord(value) &&
    isNonEmptyString(value['id']) &&
    isNonEmptyString(value['question']) &&
    isNonEmptyString(value['answer'])
  );
}

export function isFaqList(value: unknown): value is readonly FaqItem[] {
  return Array.isArray(value) && value.every(isFaqItem);
}

function isSintelAulaTabItem(value: unknown): value is SintelAulaTabItem {
  return (
    isRecord(value) &&
    isNonEmptyString(value['id']) &&
    isNonEmptyString(value['label']) &&
    isNonEmptyString(value['title']) &&
    isNonEmptyString(value['description']) &&
    isNonEmptyString(value['imageFile']) &&
    isNonEmptyString(value['imageAlt'])
  );
}

function isEcosystemItem(value: unknown): value is EcosystemItem {
  return (
    isRecord(value) &&
    isNonEmptyString(value['id']) &&
    isNonEmptyString(value['name']) &&
    isNonEmptyString(value['subtitle']) &&
    isNonEmptyString(value['badge']) &&
    isNonEmptyString(value['headline']) &&
    isNonEmptyString(value['description']) &&
    isNonEmptyString(value['storeId']) &&
    isNonEmptyString(value['storeUrl']) &&
    isNonEmptyString(value['privacyPolicyUrl']) &&
    isStringArray(value['highlights']) &&
    Array.isArray(value['tabs']) &&
    value['tabs'].every(isSintelAulaTabItem)
  );
}

export function isEcosystemList(value: unknown): value is readonly EcosystemItem[] {
  return Array.isArray(value) && value.every(isEcosystemItem);
}

function isBenefitItem(value: unknown): value is BenefitItem {
  if (!isRecord(value)) {
    return false;
  }
  const hasValidTipId =
    value['helpTipId'] === undefined || isHelpTipId(value['helpTipId']);
  const hasValidTipLabel =
    value['helpTipLabel'] === undefined || typeof value['helpTipLabel'] === 'string';
  return (
    isNonEmptyString(value['id']) &&
    typeof value['icon'] === 'string' &&
    BENEFIT_ICONS.has(value['icon']) &&
    isNonEmptyString(value['title']) &&
    isNonEmptyString(value['description']) &&
    hasValidTipId &&
    hasValidTipLabel
  );
}

function isTourTabItem(value: unknown): value is TourTabItem {
  if (!isRecord(value)) {
    return false;
  }
  const hasValidSim =
    value['hasSimulator'] === undefined || typeof value['hasSimulator'] === 'boolean';
  return (
    isNonEmptyString(value['id']) &&
    isNonEmptyString(value['label']) &&
    isNonEmptyString(value['title']) &&
    isStringArray(value['bullets']) &&
    isNonEmptyString(value['classroomTip']) &&
    isNonEmptyString(value['imageFile']) &&
    isNonEmptyString(value['imageAlt']) &&
    isHelpTipId(value['helpTipId']) &&
    hasValidSim
  );
}

function isTeamPreviewConfig(value: unknown): value is TeamPreviewConfig {
  return (
    isRecord(value) &&
    isNonEmptyString(value['id']) &&
    isNonEmptyString(value['name']) &&
    isNonEmptyString(value['colorHex']) &&
    isNonEmptyString(value['defaultPassword'])
  );
}

function isStepItem(value: unknown): value is StepItem {
  return (
    isRecord(value) &&
    typeof value['number'] === 'number' &&
    isNonEmptyString(value['title']) &&
    isNonEmptyString(value['description'])
  );
}

function isInclusionItem(value: unknown): value is InclusionItem {
  return (
    isRecord(value) &&
    isNonEmptyString(value['id']) &&
    typeof value['icon'] === 'string' &&
    INCLUSION_ICONS.has(value['icon']) &&
    isNonEmptyString(value['title']) &&
    isNonEmptyString(value['description'])
  );
}

export function isEscapeRoomContent(value: unknown): value is EscapeRoomContent {
  if (!isRecord(value) || !isRecord(value['hero'])) {
    return false;
  }
  const hero = value['hero'];
  return (
    isNonEmptyString(value['appName']) &&
    isNonEmptyString(value['version']) &&
    isNonEmptyString(value['storeId']) &&
    isNonEmptyString(value['storeUrl']) &&
    isNonEmptyString(value['contactEmail']) &&
    isNonEmptyString(value['githubUrl']) &&
    isNonEmptyString(value['linkedinUrl']) &&
    isNonEmptyString(value['privacyPolicyUrl']) &&
    isNonEmptyString(value['institutionalLine']) &&
    isNonEmptyString(value['footerInstitutional']) &&
    isNonEmptyString(hero['tag']) &&
    isNonEmptyString(hero['title']) &&
    isNonEmptyString(hero['subtitle']) &&
    isNonEmptyString(hero['primaryCta']) &&
    isNonEmptyString(hero['secondaryCta']) &&
    isNonEmptyString(hero['screenshotCaption']) &&
    isNonEmptyString(hero['lightImageFile']) &&
    isNonEmptyString(hero['lightImageAlt']) &&
    isNonEmptyString(hero['darkImageFile']) &&
    isNonEmptyString(hero['darkImageAlt']) &&
    Array.isArray(value['benefits']) &&
    value['benefits'].every(isBenefitItem) &&
    Array.isArray(value['tourTabs']) &&
    value['tourTabs'].every(isTourTabItem) &&
    Array.isArray(value['teams']) &&
    value['teams'].every(isTeamPreviewConfig) &&
    isTeamPreviewConfig(value['simulatorTeam']) &&
    Array.isArray(value['steps']) &&
    value['steps'].every(isStepItem) &&
    Array.isArray(value['inclusionItems']) &&
    value['inclusionItems'].every(isInclusionItem)
  );
}

export function normalizeSearchText(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}
