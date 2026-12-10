# SpendWise AI — Frontend

A modern, premium, responsive full-stack web application — an AI-powered personal expense tracker and financial insights dashboard.

## Tech Stack

- **Framework**: [TanStack Start](https://tanstack.com/start) with React 19
- **Routing**: [TanStack Router](https://tanstack.com/router)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com)
- **UI Components**: [Radix UI](https://www.radix-ui.com/) + [shadcn/ui](https://ui.shadcn.com/)
- **Charts**: [Recharts](https://recharts.org/)
- **State Management**: [TanStack Query](https://tanstack.com/query)
- **Build Tool**: [Vite](https://vitejs.dev)
- **Package Manager**: [Bun](https://bun.sh)

## Development

You need [Node.js](https://nodejs.org) or [Bun](https://bun.sh) installed.

```sh
# Install dependencies
bun install
# or
npm install

# Start the development server
bun run dev
# or
npm run dev
```

The app will be available at `http://localhost:3000`.

## Scripts

| Script | Description |
|--------|-------------|
| `dev` | Start the development server |
| `build` | Build for production |
| `preview` | Preview the production build |
| `lint` | Run ESLint |
| `format` | Format with Prettier |

## Project Structure

```
src/
├── components/     # Reusable UI components
│   └── ui/        # Base UI components (shadcn/ui)
├── hooks/          # Custom React hooks
├── lib/            # Utilities and helpers
├── routes/         # File-based routes (TanStack Router)
├── styles.css      # Global styles and Tailwind directives
├── router.tsx      # Router configuration
├── server.ts       # SSR server entry
└── start.ts        # TanStack Start entry
```
