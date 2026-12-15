import { Moon, Pause, Play, Sun, Snowflake } from 'lucide-react';

type Props = {
  night: boolean;
  snowAvailable: boolean;
  snow: boolean;
  onSnow: () => void;
  paused: boolean;
  onTheme: () => void;
  onPause: () => void;
};

export function SceneControls({
  night,
  paused,
  onTheme,
  onPause,
  snowAvailable,
  snow,
  onSnow,
}: Props) {
  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={onPause}
        aria-label={paused ? 'Resume animation' : 'Pause animation'}
        aria-pressed={paused}
        className="grid h-10 w-10 place-items-center rounded-full border border-[var(--line)] hover:bg-[var(--line)]"
      >
        {paused ? <Play size={14} /> : <Pause size={14} />}
      </button>
      {snowAvailable && (
        <button
          type="button"
          onClick={onSnow}
          aria-label={snow ? 'Turn snow off' : 'Turn snow on'}
          aria-pressed={snow}
          title={snow ? 'Turn snow off' : 'Turn snow on'}
          className={`flex h-10 items-center gap-2 rounded-full border px-3 text-xs hover:bg-[var(--line)] ${snow ? 'border-[#d8754c] text-[#d8754c]' : 'border-[var(--line)]'}`}
        >
          <Snowflake aria-hidden="true" size={14} />
          <span className="hidden sm:inline">Snow</span>
        </button>
      )}
      <button
        type="button"
        onClick={onTheme}
        aria-label={night ? 'Switch to day' : 'Switch to night'}
        aria-pressed={night}
        className="flex h-10 items-center gap-2 rounded-full border border-[var(--line)] px-4 text-xs hover:bg-[var(--line)]"
      >
        {night ? <Moon size={14} /> : <Sun size={14} />}
        <span>{night ? 'After hours' : 'Daylight'}</span>
      </button>
    </div>
  );
}
