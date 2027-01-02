# Smart Shoe – Digital Twin

**[Open the live demo](https://aloof-strata-motion-lab.base44.app/)**

Smart Shoe is an interactive digital twin of a sensor-equipped running shoe. It combines nine embedded sensors, real-time gait monitoring, and AI-powered analysis, showing the shoe's components, how it moves, and what the sensor data means.

## Features

- **Interactive 3D twin**: rotate, x-ray and explode the shoe to inspect its parts and all nine sensors.
- **Live monitor**: pressure, gait, heart rate, temperature, battery and route.
- **Analysis**: gait analysis and an AI-written report on each session.
- **Case study**: architecture, methodology and technologies behind the project.

The telemetry on the Monitor page is simulated, not read from a real shoe. One gait model drives every reading, so speed, pressure and heart rate stay consistent with each other.

## Tech stack

- React 19 (JavaScript)
- TanStack Start
- Tailwind CSS
- Base44 for the app backend and data
- Cloudflare for hosting

## Getting started

```bash
npm install
npm run dev
```

Other scripts:

- `npm run build` builds the app for production.
- `npm run preview` serves the production build locally.
- `npm run lint` runs ESLint.

## Repository

Source code: [punithakandra/smart-shoe](https://github.com/punithakandra/smart-shoe)

---

*Smart Shoe: step into smarter movement.*

