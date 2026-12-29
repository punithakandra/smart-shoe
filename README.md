# Smart Shoe — Live Demo

**🔴 Live demo: [Open Smart Shoe](https://aloof-strata-motion-lab.base44.app/)**

Smart Shoe is an interactive digital twin of a sensor-equipped running shoe:

- **Overview** — what the shoe contains: nine embedded sensors, one processor and a live analysis pipeline.
- **Twin lab** — take the shoe apart in 3D.
- **Monitor** — live *simulated* telemetry. One gait model drives every reading, so speed, pressure and heart rate always agree.
- **Analysis** — gait analysis and an AI-written report.
- **Case study** — background on the project.

The telemetry on the Monitor page is simulated, not read from a real shoe.

## Source code (partial)

The app is built on Base44. This repository holds only the files that could be copied from the Base44 editor so far:

- `entities/` — data models: `AnalysisRun`, `User`
- `config/site.json` — build and serve settings
- `src/api/base44Client.js` — Base44 client setup
- `src/components/analysis/` — `AiReport`, `Classifier`, `FeatureTable`, `FindingRow`, `ReportBody`

**Not yet included:** the rest of `src/` (pages, routes, hooks, `lib/` telemetry and server functions, UI components, styles), `package.json`, and the Base44 backend functions (for example `writeGaitReport`). The app will not build from this repo until those are added.

## License

MIT
