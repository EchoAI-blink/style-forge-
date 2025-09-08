import type { LightingOption, BackgroundColorOption } from './types';

export const LIGHTING_OPTIONS: LightingOption[] = [
  { value: 'soft_studio', label: 'Soft Studio' },
  { value: 'dramatic_rim', label: 'Dramatic Rim' },
  { value: 'bright_airy', label: 'Bright & Airy' },
  { value: 'minimal', label: 'Minimal' },
];

export const BACKGROUND_COLOR_OPTIONS: BackgroundColorOption[] = [
    { value: '#f0f0f0', label: 'Light Gray', color: '#f0f0f0' },
    { value: '#e2e8f0', label: 'Cool Gray', color: '#e2e8f0' },
    { value: '#2d3748', label: 'Charcoal', color: '#2d3748' },
    { value: '#1a202c', label: 'Near Black', color: '#1a202c' },
];
