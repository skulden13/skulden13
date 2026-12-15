import { useEffect, useRef, useState } from 'react';
import { MoveUpRight, Sun, Moon, Mountain } from 'lucide-react';
import { HobbyLinks } from '../../../features/hobby-links';
import { createScene } from '../lib/createScene';

type Props = { night: boolean; paused: boolean; onTheme: () => void };
export function MountainScene({ night, paused, onTheme }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const container = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLDivElement>(null);
  const scene = useRef<ReturnType<typeof createScene> | null>(null);
  const [fallback, setFallback] = useState(false);
  useEffect(() => {
    if (!host.current) return undefined;
    try {
      scene.current = createScene(host.current);
    } catch {
      setFallback(true);
    }
    return () => {
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);
  useEffect(() => scene.current?.update(night, paused), [night, paused]);
  useEffect(() => {
    const element = container.current;
    const tile = label.current;
    if (!element || !tile) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const reset = () => {
      tile.style.setProperty('--label-x', '0px');
      tile.style.setProperty('--label-y', '0px');
    };
    const move = (event: PointerEvent) => {
      if (paused || reducedMotion.matches || event.pointerType === 'touch') return;
      const bounds = element.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      tile.style.setProperty('--label-x', `${Math.max(-0.5, Math.min(0.5, x)) * 16}px`);
      tile.style.setProperty('--label-y', `${Math.max(-0.5, Math.min(0.5, y)) * 12}px`);
    };

    reset();
    element.addEventListener('pointermove', move);
    element.addEventListener('pointerleave', reset);
    element.addEventListener('pointercancel', reset);
    reducedMotion.addEventListener('change', reset);

    return () => {
      element.removeEventListener('pointermove', move);
      element.removeEventListener('pointerleave', reset);
      element.removeEventListener('pointercancel', reset);
      reducedMotion.removeEventListener('change', reset);
      reset();
    };
  }, [paused]);

  let sceneHint = 'Move to explore · tap the sun';
  if (paused) sceneHint = 'Take a moment. Stay a while.';
  if (fallback) sceneHint = 'A quiet view of the mountains';

  return (
    <div ref={container} className="relative h-full min-h-0 w-full overflow-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[12%] inset-y-[8%] rounded-full border border-[var(--line)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[20%] inset-y-[17%] rounded-full border border-dashed border-[var(--line)]"
      />
      <span className="hidden md:block compact-landscape:hidden absolute top-[12%] left-[17%] font-mono text-[9px] tracking-[.2em] text-[var(--muted)]">
        THE SCENIC ROUTE
      </span>
      <button
        type="button"
        onClick={onTheme}
        aria-label={night ? 'Sunrise: switch to day' : 'Sunset: switch to night'}
        className="absolute top-[5%] right-[12%] md:top-[15%] md:right-[20%] z-10 grid h-11 w-11 md:h-14 md:w-14 place-items-center rounded-full bg-[#e8b46e]/15 text-[#cf9751] transition-transform hover:rotate-12 hover:scale-110"
      >
        {night ? <Moon size={29} strokeWidth={1} /> : <Sun size={32} strokeWidth={1} />}
      </button>
      <div
        ref={host}
        role="img"
        aria-label="Interactive stylized Mount Kazbek landscape with an orange hiking trail. Move your pointer to change the view."
        className="absolute inset-0 touch-pan-y"
      />
      {fallback && (
        <svg
          role="img"
          aria-label="Snow-capped Mount Kazbek illustration"
          viewBox="0 0 600 500"
          className="absolute inset-0 h-full w-full"
        >
          <path
            d="M45 370 130 295 195 220 245 145 280 123 300 117 327 118 345 127 370 185 440 265 560 370Z"
            fill="#a4ad95"
          />
          <path
            d="M195 220 245 145 280 123 300 117 327 118 345 127 370 185 395 215 350 194 328 229 301 180 278 260 255 194 230 220Z"
            fill="#e5e4d8"
          />
          <path
            d="m300 380-40-65 68-41-18-47 48-47"
            stroke="#e97945"
            strokeWidth="4"
            fill="none"
          />
        </svg>
      )}
      <HobbyLinks paused={paused} />
      <div
        ref={label}
        className="translate-x-[var(--label-x,0px)] translate-y-[var(--label-y,0px)] transition-transform duration-300 ease-out motion-reduce:transform-none motion-reduce:transition-none pointer-events-none absolute right-[5%] bottom-[30%] md:bottom-[23%] compact-landscape:bottom-[28%] z-10 flex items-center gap-2 md:gap-3 rounded-xl border border-[var(--line)] bg-[var(--paper)]/90 px-3 py-2 md:px-4 md:py-3 compact-landscape:px-2 compact-landscape:py-1 shadow-sm backdrop-blur-sm sm:right-[10%]"
      >
        <Mountain
          aria-hidden="true"
          size={19}
          strokeWidth={1.3}
          className="text-[#d8754c]"
        />
        <div>
          <p className="text-sm font-medium tracking-tight">Kazbek</p>
          <p className="mt-1 font-mono text-[9px] uppercase tracking-[.14em] text-[var(--muted)]">
            5,054 m
          </p>
        </div>
      </div>
      <div className="hidden md:flex compact-landscape:hidden pointer-events-none absolute inset-x-[13%] bottom-[7%] items-end justify-between text-[var(--muted)]">
        <div>
          <p className="mb-2 font-mono text-[9px] uppercase tracking-[.16em]">
            Inspired by the Caucasus
          </p>
          <p className="text-xs">A different kind of headspace.</p>
        </div>
        <MoveUpRight size={21} strokeWidth={1} />
      </div>
      <p className="hidden md:block compact-landscape:hidden absolute bottom-1 md:bottom-0 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-[9px] uppercase tracking-[.14em] text-[var(--muted)]">
        {sceneHint}
      </p>
    </div>
  );
}
