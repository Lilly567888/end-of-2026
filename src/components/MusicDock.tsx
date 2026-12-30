import { useState } from 'react';
import { ChevronDown, ChevronUp, Pause, Play, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { celebrationAudio } from '../audio/celebrationAudio';

interface MusicDockProps {
  onQuickFirework: () => void;
}

export function MusicDock({ onQuickFirework }: MusicDockProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(() => celebrationAudio.getVolume());
  const [sfxEnabled, setSfxEnabled] = useState(() => celebrationAudio.getSfxEnabled());
  const [collapsed, setCollapsed] = useState(false);

  const handleTogglePlay = () => {
    const playing = celebrationAudio.toggleMusic();
    setIsPlaying(playing);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = parseFloat(e.target.value);
    setVolume(next);
    celebrationAudio.setVolume(next);
  };

  const handleToggleSfx = () => {
    const next = !sfxEnabled;
    setSfxEnabled(next);
    celebrationAudio.setSfxEnabled(next);
  };

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center">
      {/* Collapse/Expand Handle */}
      <button
        type="button"
        onClick={() => setCollapsed((prev) => !prev)}
        className="mb-1 inline-flex items-center gap-1 rounded-full border border-[#e15b8c]/28 bg-white/90 px-3 py-1 text-[11px] tracking-[0.08em] text-[#6e3e54] hover:text-[#3d1628] hover:border-[#e15b8c]/55 transition-colors cursor-pointer whitespace-nowrap"
        aria-expanded={!collapsed}
        aria-label={collapsed ? 'Show audio controls' : 'Hide audio controls'}
      >
        {collapsed ? (
          <>
            <ChevronUp className="h-3 w-3" />
            <span>Audio</span>
          </>
        ) : (
          <>
            <ChevronDown className="h-3 w-3" />
            <span>Hide</span>
          </>
        )}
      </button>

      {!collapsed && (
        <div className="liquid-glass rounded-full px-3.5 sm:px-4 py-2 flex items-center gap-2.5 sm:gap-3.5 max-w-[94vw]">
          <button
            type="button"
            onClick={handleTogglePlay}
            aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
            className={`inline-flex items-center justify-center h-8 w-8 rounded-full border transition-all cursor-pointer shrink-0 ${
              isPlaying
                ? 'border-[#c9467b] bg-[#e15b8c] text-white'
                : 'border-[#e15b8c]/35 bg-white text-[#3d1628] hover:border-[#e15b8c]/70'
            }`}
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 ml-0.5" />}
          </button>

          <span className="hidden sm:inline text-xs font-medium text-[#3d1628] whitespace-nowrap shrink-0">
            {isPlaying ? 'Midnight Chimes' : 'Play Music'}
          </span>

          <div className="h-4 w-px bg-[#e15b8c]/22 shrink-0" aria-hidden="true" />

          <div className="flex items-center gap-2 shrink-0">
            <Volume2 className="h-3.5 w-3.5 text-[#6e3e54] shrink-0" />
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={volume}
              onChange={handleVolumeChange}
              aria-label="Music volume"
              className="ny-slider w-16 sm:w-20"
            />
          </div>

          <div className="h-4 w-px bg-[#e15b8c]/22 shrink-0" aria-hidden="true" />

          <button
            type="button"
            onClick={handleToggleSfx}
            aria-label={sfxEnabled ? 'Mute celebration sound effects' : 'Enable celebration sound effects'}
            title={sfxEnabled ? 'Sound effects on' : 'Sound effects muted'}
            className={`inline-flex items-center justify-center h-8 w-8 rounded-full border transition-colors cursor-pointer shrink-0 ${
              sfxEnabled
                ? 'border-[#e15b8c]/30 bg-[#fff0f6] text-[#c9467b] hover:border-[#c9467b]/60'
                : 'border-[#e15b8c]/18 bg-white/60 text-[#8c5a71]/60 hover:text-[#3d1628]'
            }`}
          >
            {sfxEnabled ? <Sparkles className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
          </button>

          <button
            type="button"
            onClick={onQuickFirework}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#e15b8c]/38 bg-[#e15b8c]/12 px-3 py-1 text-xs font-medium text-[#8f204e] hover:bg-[#e15b8c] hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Fireworks</span>
          </button>
        </div>
      )}
    </div>
  );
}
