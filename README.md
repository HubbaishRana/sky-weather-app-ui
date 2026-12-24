# Sky: A weather app whose background is the real sky

Eight screens for a weather app built on one living sky: colour by hour, the sun on its arc, lit clouds, stars and moon, rain streaks with drops running down the glass, drifting snow and real lightning. Scroll the hours on Today and the sky scrubs through the day, drag the marker along the hourly curve, open any of ten days and the sky turns into that weather, play the rain radar to see when it reaches your street, browse saved cities that each show their own sky at local time, drag the sun along its arc, read a storm warning while the lightning flashes, and start with an onboarding the sky narrates. Zero dependencies.

Live demos of every component, with a colour picker: **[motionmart.store/p/sky](https://motionmart.store/p/sky)**

Comes in React, Next.js, TypeScript, Vue 3, HTML/CSS/JS, Tailwind CSS, Motion. Zero dependencies. MIT licensed.

## Screens

| Screen | What it does |
|---|---|
| [Welcome](https://motionmart.store/p/sky/sky-welcome) | Every onboarding step moves the real sky: sunrise, the sunset clearing, rain on the glass, then night. |
| [Today](https://motionmart.store/p/sky/sky-today) | Scroll the hour strip and the whole sky scrubs through the day with it, storm to sunset to stars. |
| [Hourly](https://motionmart.store/p/sky/sky-hourly) | Drag the marker along the temperature curve and the sky behind the chart follows the hour. |
| [10 days](https://motionmart.store/p/sky/sky-week) | Every range sits on one shared scale; open a day and the sky becomes that day’s weather. |
| [Radar](https://motionmart.store/p/sky/sky-radar) | Rain cells drift in on the wind; play or scrub the timeline and the headline works out when rain reaches your pin. |
| [Places](https://motionmart.store/p/sky/sky-places) | Each saved city is a window onto its own sky at local time; search folds the others away. |
| [Sun and moon](https://motionmart.store/p/sky/sky-sun) | Drag the sun along its arc and the sky follows, with golden and blue hour marked on the way. |
| [Storm alert](https://motionmart.store/p/sky/sky-alert) | A warning screen under a real storm: lightning flashes, the card flinches, and a live now marker sits in the warning window. |

Each one has its own live demo on the store; click its name.

## Use it

Every component is one framework-free core file plus a thin wrapper, so all versions look and move the same.
Pick your framework folder, then the component folder, and copy its files into your project.

| Folder | Setup |
|---|---|
| `react/` React (TypeScript) | Copy both files into your components folder. No packages to install. |
| `next/` Next.js (App Router) | Put both component files in components/. The page imports it from a Server Component. |
| `vue/` Vue 3 | Copy both files into your components folder. No packages to install. |
| `html/` HTML/CSS/JS | Save both files side by side and open index.html. No build step. |
| `tailwind/` Tailwind CSS v4 | Copy the files, and import the .css file once after tailwindcss in your global CSS. |
| `motion/` Motion | Copy the files into one folder, then npm i motion. |

With the shadcn CLI:

```bash
npx shadcn@latest add https://motionmart.store/r/sky-welcome.json
```

## Colour

The default accent is `#7cc4ff`. Set `--sky-accent` (and `--sky-ink` for text on the accent) on any parent element to recolour it:

```css
.my-app {
  --sky-accent: #ff9a5c;
}
```

## License

MIT. Use, change and share it in personal and commercial projects, including client work. Keep the copyright notice.

## More

Sky is one of the packs on **[Motionmart](https://motionmart.store)**: animated component packs, 3D landing pages, website templates and app UI kits in React, Next.js, Vue, HTML, Tailwind and Motion.
