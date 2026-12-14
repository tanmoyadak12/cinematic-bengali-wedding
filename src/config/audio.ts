export interface AudioTrack {
src: string;
title: string;
}

export const AUDIO_PLAYLIST: AudioTrack[] = [
{
src: '/audio/01-wedding-theme.mp3',
title: 'Wedding Theme',
},
];

export const AUDIO_SETTINGS = {
startAfterFirstInteraction: true,
loopPlaylist: true,
defaultVolume: 0.28,
};
