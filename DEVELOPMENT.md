# Personal site draft

React + TypeScript + Tailwind CSS + Three.js. The GitHub profile stays in README.md.

```sh
npm install
npm run dev
npm run build
npm run preview
```

FSD layers: `app` bootstraps the application and global styles; `pages/home` composes the page; `widgets` contain the profile and mountain scene; `features/scene-controls` provides the day/night and animation controls; `shared` holds contact configuration. Slices expose public APIs through `index.ts`. The procedural Three.js renderer belongs to the mountain widget's `lib` segment.

Contact links live in `src/shared/config/profile.ts`. The site uses relative asset paths and can be deployed from `dist` to static hosting. No deployment is configured or performed.

The scene respects reduced motion, can be paused, stops animation in background tabs, and disposes GPU resources on unmount. If WebGL is unavailable, a static SVG landscape appears. No external fonts, models, or textures are loaded.

## Code style

```sh
npm run lint
npm run lint:fix
npm run format
npm run format:check
```

ESLint extends Airbnb and Airbnb Hooks, with TypeScript's recommended rules. ESLint 8.57.1 is used because the published Airbnb configuration supports ESLint 7/8. Prettier owns formatting (two-space indentation, single quotes, semicolons, and a 90-column target); `eslint-config-prettier` disables conflicting formatting rules. JSON and JSX are formatted across multiple lines where appropriate.

The small rule adaptations support TypeScript, React's automatic JSX runtime, and FSD named public exports. Accessibility and hook checks remain enabled. The existing GitHub profile README is excluded from formatting to preserve its hand-authored layout.
