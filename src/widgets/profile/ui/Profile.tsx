import { ArrowUpRight, Github, Linkedin } from 'lucide-react';
import { ExploreStack } from '../../../features/explore-stack';
import { profile } from '../../../shared/config/profile';

export function Profile() {
  return (
    <section className="relative z-10 max-w-xl py-2 md:py-4 compact-landscape:py-0 compact-landscape:min-w-0">
      <p className="compact-landscape:hidden mb-2 md:mb-3 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[.22em] text-[var(--muted)]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#d8754c]" />
        Engineer. Runner. Explorer.
      </p>
      <h1 className="text-[clamp(2rem,min(5.6vw,9svh),5.8rem)] compact-landscape:text-[clamp(1.4rem,3.2vw,1.8rem)] compact-landscape:leading-tight leading-[.98] font-normal tracking-[-.075em]">
        Denys
        <br className="compact-landscape:hidden" /> Skulimovskyi
        <span className="text-[#d8754c]">.</span>
      </h1>
      <p className="compact-landscape:mt-1 compact-landscape:text-sm mt-2 md:mt-3 text-base tracking-[-.02em] lg:text-lg">
        Building software.
        <br className="compact-landscape:hidden" />{' '}
        <span className="text-[var(--muted)]">Exploring trails.</span>
      </p>
      <p className="compact-landscape:mt-1 compact-landscape:text-[11px] compact-landscape:leading-4 mt-2 md:mt-3 max-w-[410px] text-xs leading-5 lg:text-sm text-[var(--muted)]">
        Frontend / Full-stack Engineer.
        <span className="compact-landscape:hidden">
          <br />
          15+ years turning complex ideas into simple, thoughtful experiences.
        </span>
      </p>
      <ExploreStack />
      <nav
        aria-label="Contact links"
        className="compact-landscape:mt-2 mt-2 flex flex-wrap items-center gap-6"
      >
        <a
          href={profile.email}
          className="group flex items-center gap-5 rounded-full bg-[var(--ink)] px-5 py-2.5 compact-landscape:py-2 compact-landscape:text-xs text-sm text-[var(--paper)] transition-transform hover:-translate-y-1"
        >
          Say hello{' '}
          <ArrowUpRight
            size={16}
            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </a>
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub profile"
          className="transition-colors hover:text-[#d8754c]"
        >
          <Github size={20} strokeWidth={1.5} />
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn profile"
          className="transition-colors hover:text-[#d8754c]"
        >
          <Linkedin size={20} strokeWidth={1.5} />
        </a>
      </nav>
    </section>
  );
}
