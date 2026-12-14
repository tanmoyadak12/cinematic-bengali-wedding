export interface AudioTrack {
  src: string;
  title: string;
}

/**
 * Upload these exact MP3 filenames into public/audio/.
 * Playback order follows the order listed below.
 */
export const AUDIO_PLAYLIST: AudioTrack[] = [
  { src: '/audio/01-opening.mp3', title: 'Opening' },
  { src: '/audio/02-bride-entry.mp3', title: 'Bride Entry' },
  { src: '/audio/03-groom-entry.mp3', title: 'Groom Entry' },
  { src: '/audio/04-wedding-moments.mp3', title: 'Wedding Moments' },
  { src: '/audio/05-finale.mp3', title: 'Finale' },
];

export const AUDIO_SETTINGS = {
  startAfterFirstInteraction: true,
  loopPlaylist: true,
  defaultVolume: 0.28,
};
