export type ThemeMode = 'light' | 'dark';

export type ContrastMode = 'normal' | 'high';

export interface AccessibilityPreferences {
  readonly theme: ThemeMode;
  readonly contrast: ContrastMode;
  readonly fontScale: number;
  readonly cursorHighlight: boolean;
}

export const MIN_FONT_SCALE = 0.85;
export const MAX_FONT_SCALE = 1.6;
export const FONT_SCALE_STEP = 0.05;
export const DEFAULT_FONT_SCALE = 1;
export const PREFERENCES_STORAGE_KEY = 'liberaedtech.escape-room-3.preferences';
