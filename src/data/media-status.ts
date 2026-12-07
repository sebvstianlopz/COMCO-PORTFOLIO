/**
 * Every image in src/assets/media is currently a low-resolution stand-in cut from the Canva deck.
 * While an image is listed as 'temporary', <Media> applies the "preview" treatment.
 * When an original arrives: replace the file (same name) and set it to 'final' (or remove the key
 * and change DEFAULT to 'final' once everything is swapped).
 */
export type MediaStatus = 'temporary' | 'final';
export const DEFAULT_STATUS: MediaStatus = 'temporary';
export const mediaStatus: Record<string, MediaStatus> = {
  // 'hospitality/misraices-chef': 'final',
};
export const statusOf = (key: string): MediaStatus => mediaStatus[key] ?? DEFAULT_STATUS;
