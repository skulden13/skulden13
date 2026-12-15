import { useId, useState } from 'react';
import { Plus } from 'lucide-react';
import { technologies } from '../model/technologies';

export function ExploreStack() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const instanceId = useId();

  return (
    <div className="relative mt-3 compact-landscape:mt-2">
      <div
        className="grid grid-cols-4 gap-1.5 lg:flex lg:flex-wrap"
        role="group"
        aria-label="Explore my tech stack"
      >
        {technologies.map((technology) => {
          const isActive = activeId === technology.id;

          return (
            <button
              key={technology.id}
              id={`${instanceId}-${technology.id}-button`}
              type="button"
              aria-expanded={isActive}
              aria-controls={`${instanceId}-${technology.id}-details`}
              onClick={() => setActiveId(isActive ? null : technology.id)}
              onKeyDown={(event) => {
                if (event.key === 'Escape') setActiveId(null);
              }}
              className={`compact-landscape:gap-1 compact-landscape:tracking-normal compact-landscape:px-1 group flex min-h-11 flex-col lg:flex-row items-center justify-center gap-1.5 rounded-full border px-2 font-mono text-[9px] uppercase tracking-wider transition-colors hover:border-[#d8754c] hover:text-[#d8754c] motion-reduce:transition-none ${
                isActive
                  ? 'border-[#d8754c] bg-[#d8754c]/10 text-[#d8754c]'
                  : 'border-[var(--line)] text-[var(--muted)]'
              }`}
            >
              <svg
                aria-hidden="true"
                focusable="false"
                viewBox="0 0 24 24"
                width={18}
                height={18}
                fill="currentColor"
                className="shrink-0"
              >
                <path d={technology.iconPath} />
              </svg>
              {technology.name}
              <Plus
                aria-hidden="true"
                size={12}
                className={`hidden lg:block transition-transform motion-reduce:transition-none ${isActive ? 'rotate-45' : 'group-hover:rotate-90'}`}
              />
            </button>
          );
        })}
      </div>
      <div
        className={`mt-1 grid min-h-[3.75rem] md:mt-2 md:min-h-[4.5rem] compact-landscape:absolute compact-landscape:inset-x-0 compact-landscape:bottom-full compact-landscape:z-30 compact-landscape:mb-2 compact-landscape:mt-0 compact-landscape:min-h-0 compact-landscape:rounded-lg compact-landscape:border compact-landscape:border-[var(--line)] compact-landscape:bg-[var(--paper)] compact-landscape:p-3 compact-landscape:shadow-lg ${activeId ? '' : 'compact-landscape:invisible compact-landscape:pointer-events-none'}`}
      >
        {technologies.map((technology) => (
          <div
            key={technology.id}
            id={`${instanceId}-${technology.id}-details`}
            role="region"
            aria-labelledby={`${instanceId}-${technology.id}-button`}
            aria-hidden={activeId !== technology.id}
            className={`col-start-1 row-start-1 compact-landscape:text-[10px] compact-landscape:leading-[14px] compact-landscape:py-0 self-start max-w-[350px] border-l-2 border-[#d8754c]/60 py-1 pl-3 text-[11px] leading-4 md:text-xs md:leading-5 text-[var(--muted)] ${activeId === technology.id ? 'visible' : 'invisible'}`}
          >
            {technology.description}
          </div>
        ))}
      </div>
    </div>
  );
}
