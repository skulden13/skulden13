import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Camera, Footprints } from 'lucide-react';
import { profile } from '../../../shared/config/profile';
import { createHobbyScene, type Hobby } from '../lib/createHobbyScene';

function HobbyIcon({
  hobby,
  paused,
  hovered,
}: {
  hobby: Hobby;
  paused: boolean;
  hovered: boolean;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<ReturnType<typeof createHobbyScene> | null>(null);
  const [available, setAvailable] = useState(false);
  const settings = useRef({ paused, hovered });

  useEffect(() => {
    settings.current = { paused, hovered };
    scene.current?.update(paused, hovered);
  }, [paused, hovered]);

  useEffect(() => {
    const media = window.matchMedia('(min-width: 768px) and (min-height: 501px)');
    const sync = () => {
      scene.current?.dispose();
      scene.current = null;
      setAvailable(false);
      if (!media.matches || !canvas.current) return;
      try {
        scene.current = createHobbyScene(canvas.current, hobby);
        scene.current.update(settings.current.paused, settings.current.hovered);
        setAvailable(true);
      } catch {
        setAvailable(false);
      }
    };
    sync();
    media.addEventListener('change', sync);
    return () => {
      media.removeEventListener('change', sync);
      scene.current?.dispose();
      scene.current = null;
    };
  }, [hobby]);

  const Icon = hobby === 'photography' ? Camera : Footprints;
  return (
    <>
      <canvas
        ref={canvas}
        aria-hidden="true"
        className={`${available ? 'block' : 'hidden'} h-[88px] w-28`}
      />
      {!available && <Icon aria-hidden="true" size={17} strokeWidth={1.5} />}
    </>
  );
}

function HobbyLink({ hobby, paused }: { hobby: Hobby; paused: boolean }) {
  const [hovered, setHovered] = useState(false);
  const label = hobby === 'photography' ? 'Photography' : 'Trail running';
  const href = hobby === 'photography' ? profile.photography : profile.running;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      className="flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--paper)]/90 px-3 text-[10px] text-[var(--ink)] backdrop-blur-sm transition-colors hover:border-[#d8754c] hover:text-[#d8754c] md:flex-col md:gap-0 md:border-transparent md:bg-transparent md:px-1 md:pb-2 md:backdrop-blur-none compact-landscape:flex-row compact-landscape:gap-1 compact-landscape:border-[var(--line)] compact-landscape:bg-[var(--paper)] compact-landscape:px-2"
    >
      <HobbyIcon hobby={hobby} paused={paused} hovered={hovered} />
      <span className="flex items-center gap-1 whitespace-nowrap">
        {label}
        <ArrowUpRight aria-hidden="true" size={11} />
      </span>
    </a>
  );
}

export function HobbyLinks({ paused }: { paused: boolean }) {
  return (
    <nav
      aria-label="Photography and running profiles"
      className="pointer-events-none absolute inset-x-3 bottom-0 z-20 flex justify-start gap-2 md:inset-0 md:block compact-landscape:inset-x-1 compact-landscape:top-auto compact-landscape:bottom-0 compact-landscape:flex compact-landscape:gap-1 [&>div]:pointer-events-auto"
    >
      <div className="md:absolute md:left-[5%] md:top-[27%] compact-landscape:static">
        <HobbyLink hobby="photography" paused={paused} />
      </div>
      <div className="md:absolute md:left-[9%] md:bottom-[18%] compact-landscape:static">
        <HobbyLink hobby="running" paused={paused} />
      </div>
    </nav>
  );
}
