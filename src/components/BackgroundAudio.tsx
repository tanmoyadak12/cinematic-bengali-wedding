import { useCallback, useEffect, useRef, useState } from 'react';
import { Music2, Volume2, VolumeX } from 'lucide-react';
import { AUDIO_PLAYLIST, AUDIO_SETTINGS } from '@/config/audio';

/**
 * Discreet wedding background audio.
 * Audio starts after a visitor gesture because browsers block reliable autoplay
 * with sound before interaction. The small fixed button always allows pause/mute.
 */
export default function BackgroundAudio() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [muted, setMuted] = useState(false);

  const tracks = AUDIO_PLAYLIST;
  const currentTrack = tracks[trackIndex];

  const play = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || !currentTrack) return;
    try {
      audio.volume = AUDIO_SETTINGS.defaultVolume;
      audio.muted = muted;
      await audio.play();
      setIsPlaying(true);
      setHasStarted(true);
    } catch {
      // Some browsers may still reject playback; the visitor can tap the music button.
      setIsPlaying(false);
    }
  }, [currentTrack, muted]);

  useEffect(() => {
    if (!AUDIO_SETTINGS.startAfterFirstInteraction || !currentTrack || hasStarted) return;
    const start = () => { void play(); };
    window.addEventListener('pointerdown', start, { once: true });
    window.addEventListener('keydown', start, { once: true });
    return () => {
      window.removeEventListener('pointerdown', start);
      window.removeEventListener('keydown', start);
    };
  }, [currentTrack, hasStarted, play]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = muted;
  }, [muted]);

  const togglePlayback = async () => {
    const audio = audioRef.current;
    if (!audio || !currentTrack) return;
    if (audio.paused) {
      await play();
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  const handleEnded = () => {
    if (!tracks.length) return;
    const next = trackIndex + 1;
    if (next < tracks.length) {
      setTrackIndex(next);
    } else if (AUDIO_SETTINGS.loopPlaylist) {
      setTrackIndex(0);
    } else {
      setIsPlaying(false);
    }
  };

  useEffect(() => {
    if (!hasStarted || !currentTrack) return;
    const audio = audioRef.current;
    if (audio) void audio.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
  }, [trackIndex, hasStarted, currentTrack]);

  if (!currentTrack) return null;

  return (
    <>
      <audio
        ref={audioRef}
        src={currentTrack.src}
        preload="none"
        loop={false}
        onEnded={handleEnded}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />
      <div className="wedding-audio-control" aria-label="Background music controls">
        <button
          type="button"
          className="wedding-audio-button"
          onClick={() => void togglePlayback()}
          aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
          title={isPlaying ? 'Pause music' : 'Play music'}
        >
          {isPlaying ? <Volume2 size={17} /> : <Music2 size={17} />}
        </button>
        <button
          type="button"
          className="wedding-audio-mute"
          onClick={() => setMuted((value) => !value)}
          aria-label={muted ? 'Unmute background music' : 'Mute background music'}
          title={muted ? 'Unmute' : 'Mute'}
        >
          {muted ? <VolumeX size={14} /> : <Volume2 size={14} />}
        </button>
      </div>
    </>
  );
}
