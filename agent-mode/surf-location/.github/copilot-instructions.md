# Copilot Instructions for Surf Location Project

## Project Overview
This is a Next.js project using the App Router pattern with TypeScript and modern tooling. The project uses shadcn/ui components with Tailwind CSS for styling.

## Key Technologies & Architecture
- Next.js (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui components
- Lucide icons (as configured in components.json)

## Project Structure
```
/app         - Next.js App Router pages and layouts
/components  - React components
  /ui       - shadcn/ui components
/lib        - Utility functions and shared code
/public     - Static assets
```

## Development Workflows

### Getting Started
```bash
npm install
npm run dev
```
The development server will run at http://localhost:3000

### Component Guidelines
1. UI Components
   - Use shadcn/ui components from `@/components/ui`
   - Add new shadcn components using `npx shadcn add [component-name]`
   - All components use the Zinc color scheme (configured in components.json)
   - Always try to find simialar shadcn/ui component before creating a custom component
   - ALways create reusable and modular component unless it is detemental to performance

2. File Structure
   - Place page components in `app/` directory
   - Reusable components go in `components/`
   - Utilities and helpers go in `lib/`

### Import Aliases (configured in components.json)
- `@/components/*` - React components
- `@/components/ui/*` - shadcn/ui components
- `@/lib/*` - Utility functions
- `@/hooks/*` - React hooks

### Styling Conventions
- Use Tailwind CSS for styling
- Follow the New York style from shadcn/ui
- CSS variables are enabled for theming
- Base color scheme is Zinc

## Key Files
- `app/page.tsx` - Main landing page component
- `components.json` - shadcn/ui configuration
- `lib/utils.ts` - Common utility functions

## Tips for AI Agents
1. When adding new shadcn components:
   - First run `npx shadcn add [component-name]`
   - Import from `@/components/ui/[component-name]`

2. When creating new pages:
   - Use the App Router pattern in the `app` directory
   - Follow TypeScript conventions

3. For styling:
   - Prefer Tailwind utility classes
   - Use shadcn's pre-built components when available
   - Maintain consistency with the Zinc color scheme

Let me know if you need any clarification or have sections to add!
