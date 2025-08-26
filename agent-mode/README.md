# Agent Mode

This repository contains Next.js projects and experiments. The main project is `surf-location`, a modern web app for searching surf locations and viewing marine data.

## Projects

### surf-location

A Next.js app using the App Router, TypeScript, Tailwind CSS, and shadcn/ui components.

#### Features

- Location search with Open-Meteo geocoding API
- Marine weather data for selected locations
- Modern UI with shadcn/ui and Lucide icons
- Responsive design and theming

#### Getting Started

```bash
cd surf-location
npm install
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) in your browser.

#### Project Structure

- `app/` - Pages and layouts (App Router)
- `components/` - React components
  - `ui/` - shadcn/ui components
- `lib/` - Utility functions
- `public/` - Static assets

#### Styling

- Tailwind CSS with Zinc color scheme
- CSS variables for theming

#### Adding Components

Use shadcn/ui generator:

```bash
npx shadcn add [component-name]
```

#### Learn More

See [surf-location/README.md](surf-location/README.md) for details.

---

## License