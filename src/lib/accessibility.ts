import {
  PREFERENCES_STORAGE_KEY,
  type AccessibilityPreferences,
} from '../types/preferences';
import { readStorage, writeStorage } from './storage';
import { applyThemeAttribute, getSystemPreferredTheme } from './theme';
import { clampFontScale, parsePreferences } from './validators';

export function loadAccessibilityPreferences(): AccessibilityPreferences {
  const raw = readStorage(PREFERENCES_STORAGE_KEY);
  return parsePreferences(raw, getSystemPreferredTheme());
}

export function saveAccessibilityPreferences(prefs: AccessibilityPreferences): void {
  const normalized: AccessibilityPreferences = {
    theme: prefs.theme,
    contrast: prefs.contrast,
    fontScale: clampFontScale(prefs.fontScale),
    cursorHighlight: prefs.cursorHighlight,
  };
  writeStorage(PREFERENCES_STORAGE_KEY, JSON.stringify(normalized));
}

export function applyAccessibilityPreferences(prefs: AccessibilityPreferences): void {
  applyThemeAttribute(prefs.theme);
  document.documentElement.setAttribute('data-contrast', prefs.contrast);
  document.documentElement.style.setProperty('--font-scale', String(clampFontScale(prefs.fontScale)));
}
