import { siReact, siTypescript, siNextdotjs, siPython } from 'simple-icons';

export const technologies = [
  {
    id: 'react',
    name: 'React',
    iconPath: siReact.path,
    description:
      'Reusable components and data-rich interfaces — from energy-market dashboards to learning platforms.',
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    iconPath: siTypescript.path,
    description:
      'Typed frontend architecture, with React, Redux Toolkit, and Storybook for maintainable applications.',
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    iconPath: siNextdotjs.path,
    description:
      'Built a document-management admin panel from scratch, with Material UI and Auth.js.',
  },
  {
    id: 'python',
    name: 'Python',
    iconPath: siPython.path,
    description:
      'Django applications, Telegram bots, and a trail-running CLI for athlete rankings and race reports.',
  },
] as const;
