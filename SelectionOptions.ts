/**
 * Language-independent keys and ordering for the post-language selection
 * screen (Occasion / Mood / Background), plus the background tint palette.
 *
 * @format
 */

export type OccasionKey =
  | 'general'
  | 'goodMorning'
  | 'goodAfternoon'
  | 'goodEvening'
  | 'goodNight'
  | 'diwali'
  | 'holi'
  | 'christmas'
  | 'newYear'
  | 'birthday'
  | 'eid';

export type MoodKey =
  | 'any'
  | 'happy'
  | 'romantic'
  | 'energetic'
  | 'calm'
  | 'motivational'
  | 'funny';

export type BackgroundKey =
  | 'default'
  | 'nature'
  | 'city'
  | 'beach'
  | 'abstract'
  | 'minimal'
  | 'festiveLights'
  | 'nightSky'
  | 'sunset';

export const OCCASION_KEYS: OccasionKey[] = [
  'general',
  'goodMorning',
  'goodAfternoon',
  'goodEvening',
  'goodNight',
  'diwali',
  'holi',
  'christmas',
  'newYear',
  'birthday',
  'eid',
];

export const MOOD_KEYS: MoodKey[] = [
  'any',
  'happy',
  'romantic',
  'energetic',
  'calm',
  'motivational',
  'funny',
];

export const BACKGROUND_KEYS: BackgroundKey[] = [
  'default',
  'nature',
  'city',
  'beach',
  'abstract',
  'minimal',
  'festiveLights',
  'nightSky',
  'sunset',
];

export const BACKGROUND_COLORS: Record<BackgroundKey, string> = {
  default: '#e5e0ff',
  nature: '#d9f0d3',
  city: '#d9e4f5',
  beach: '#fff2cf',
  abstract: '#f2d9f5',
  minimal: '#ececec',
  festiveLights: '#ffe9b3',
  nightSky: '#d6d6f5',
  sunset: '#ffdcc2',
};

export interface Selections {
  occasion: OccasionKey;
  mood: MoodKey;
  background: BackgroundKey;
}

export const DEFAULT_SELECTIONS: Selections = {
  occasion: 'general',
  mood: 'any',
  background: 'default',
};
