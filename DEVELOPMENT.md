# Personal site draft

React + TypeScript + Tailwind CSS + Three.js. The GitHub profile stays in README.md.

```sh
npm install
npm run dev
npm run build
npm run preview
```

FSD layers: `app` bootstraps the application and global styles; `pages/home` composes the page; `widgets` contain the profile and mountain scene; `features/scene-controls` provides the day/night and animation controls; `shared` holds contact configuration. Slices expose public APIs through `index.ts`. The procedural Three.js renderer belongs to the mountain widget's `lib` segment.

Contact links live in `src/shared/config/profile.ts`. The site uses relative asset paths and can be deployed from `dist` to static hosting. The GitHub Pages workflow builds and publishes `dist` on pushes to `main`, or when manually triggered.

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

## Publish to GitHub Pages

1. Open [repository Pages settings](https://github.com/skulden13/skulden13/settings/pages).
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. Commit and push the site files, lockfile, and `.github/workflows/deploy-pages.yml` to `main`.
4. Watch **Actions → Deploy to GitHub Pages**. After the deployment succeeds, open <https://skulden13.github.io/skulden13/>.

Every subsequent push to `main` publishes an update after linting and building successfully. You can also choose **Run workflow** in the Actions tab. No personal access token or `gh-pages` branch is needed; deployment uses GitHub's workflow token and `github-pages` environment.

Vite's relative `base: './'` keeps generated asset URLs working under the `/skulden13/` repository path, including the lazy-loaded mountain scene. Only the `dist` artifact is published; the profile README remains in the repository.

The workflow uses Node.js 22 and `npm ci` for reproducible dependency installation. GitHub Actions deployment has to be enabled before the first run; creating this workflow locally does not publish the site.
