import { lazy, Suspense, useEffect, useState, type CSSProperties } from 'react';
import { Mountain, MapPin } from 'lucide-react';
import { useWinterSeason } from '../../../shared/lib/useWinterSeason';
import { Profile } from '../../../widgets/profile';
import { SceneControls } from '../../../features/scene-controls';

const MountainScene = lazy(() =>
  import('../../../widgets/mountain-scene').then((m) => ({ default: m.MountainScene })),
);

export function HomePage() {
  const winter = useWinterSeason();
  const [snow, setSnow] = useState(true);
  const [night, setNight] = useState(
    () => window.matchMedia('(prefers-color-scheme: dark)').matches,
  );

  const [paused, setPaused] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const change = () => setPaused(query.matches);
    query.addEventListener('change', change);
    return () => query.removeEventListener('change', change);
  }, []);

  const palette = {
    '--paper': night ? '#171f25' : '#f5f3ed',
    '--ink': night ? '#e7e9de' : '#28332c',
    '--muted': night ? '#a5afa7' : '#72796e',
    '--line': night ? '#ffffff18' : '#28332c19',
  } as CSSProperties;

  return (
    <div
      style={palette}
      className="compact-landscape:pl-[max(1rem,env(safe-area-inset-left))] compact-landscape:pr-[max(1rem,env(safe-area-inset-right))] compact-landscape:pb-[env(safe-area-inset-bottom)] flex h-dvh flex-col overflow-x-clip bg-[var(--paper)] px-4 text-[var(--ink)] transition-colors duration-700 sm:px-8 xl:px-16"
    >
      <header className="mx-auto flex w-full max-w-[1440px] items-center justify-between border-b border-[var(--line)] py-2 md:py-3 shrink-0 compact-landscape:py-1">
        <a
          href="#home"
          aria-label="Denys home"
          className="flex items-center gap-2 text-sm font-semibold tracking-tight"
        >
          <Mountain size={23} strokeWidth={1.4} />
          <span>
            ds<span className="text-[#d8754c]">.</span>
          </span>
        </a>
        <span className="hidden font-mono text-[10px] uppercase tracking-[.18em] text-[var(--muted)] sm:block compact-landscape:hidden">
          Somewhere between code & the mountains.
        </span>
        <SceneControls
          night={night}
          paused={paused}
          snowAvailable={winter}
          snow={winter && snow}
          onSnow={() => setSnow((value) => !value)}
          onTheme={() => setNight((v) => !v)}
          onPause={() => setPaused((v) => !v)}
        />
      </header>

      <main
        id="home"
        className="relative mx-auto grid min-h-0 w-full max-w-[1440px] flex-1 grid-rows-[auto_minmax(0,1fr)] items-center md:grid-cols-[.95fr_1.05fr] md:grid-rows-1 compact-landscape:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] compact-landscape:grid-rows-[minmax(0,1fr)] compact-landscape:gap-4 compact-landscape:py-2"
      >
        <Profile />

        <div className="relative h-full min-h-0 md:-ml-8 md:-mr-8 md:max-h-[650px] compact-landscape:mx-0">
          <Suspense
            fallback={
              <div className="grid h-full place-items-center text-xs text-[var(--muted)]">
                Finding a quiet place…
              </div>
            }
          >
            <MountainScene
              night={night}
              paused={paused}
              snow={winter && snow}
              onTheme={() => setNight((v) => !v)}
            />
          </Suspense>
        </div>
      </main>

      <footer className="mx-auto flex w-full max-w-[1440px] shrink-0 flex-wrap items-center justify-between gap-2 border-t border-[var(--line)] py-2 md:py-3 compact-landscape:py-1 compact-landscape:relative compact-landscape:z-20 compact-landscape:bg-[var(--paper)] text-[10px] tracking-wide text-[var(--muted)]">
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px]">
          <MapPin size={12} aria-hidden="true" />
          <span>Tbilisi, Georgia 🇬🇪</span>
          <span className="opacity-40">/</span>
          <span>Originally from Ukraine 🇺🇦</span>
        </p>
        <span className="hidden font-mono lg:inline">
          BUILT WITH CURIOSITY <span className="ml-2 text-[#d8754c]">↗</span>
        </span>
      </footer>
    </div>
  );
}
