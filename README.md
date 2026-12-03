# Skin Care

<p align="center">
  <strong>A modern web application for Skin Care built with Next.js, React, and TypeScript.</strong>
</p>

Skin Care (`skin_care_client`) is a Next.js App Router frontend project built with React 19, TypeScript, Tailwind CSS 4, Motion, and Lucide icons.

---

## Highlights

- Built with the Next.js 16 App Router, React 19, and strict TypeScript
- Utility-first styling with Tailwind CSS 4 and Turbopack
- Reusable shared navigation component (`src/components/shared/navbar/`)
- Custom 404 and Coming Soon experience (`src/components/not-found/`)
- Motion animations and Lucide React icons
- Configured for local assets in `public/` and remote images from `images.unsplash.com`
- ESLint setup with `eslint-config-next`

## Pages and Routes

| Route | Description |
|---|---|
| `/` | Home page |
| `/coming-soon` | Coming Soon and waitlist-style experience |
| Any unmatched route | Custom 404 not-found page |

## Tech Stack

| Technology | Purpose |
|---|---|
| [Next.js 16](https://nextjs.org/) | React framework and App Router |
| [React 19](https://react.dev/) | UI rendering |
| [TypeScript](https://www.typescriptlang.org/) | Static type checking |
| [Tailwind CSS 4](https://tailwindcss.com/) | Utility-first styling |
| [Motion](https://motion.dev/) | Interface animations |
| [Lucide React](https://lucide.dev/) | Icon library |
| [Bun](https://bun.sh/) | Package manager and scripts |

## Project Structure

```text
skin_care_client/
├── public/
│   ├── hero/                  # Hero image assets
│   ├── logo/                  # Brand logo assets
│   ├── favicon.ico
│   └── favicon.png
├── src/
│   ├── app/
│   │   ├── coming-soon/
│   │   │   └── page.tsx       # Coming Soon page
│   │   ├── globals.css        # Global styles and Tailwind CSS import
│   │   ├── layout.tsx         # Root layout and metadata
│   │   ├── not-found.tsx      # Custom 404 route
│   │   └── page.tsx           # Home page
│   └── components/
│       ├── not-found/         # 404 and Coming Soon components
│       └── shared/            # Shared UI components (navbar, etc.)
├── bun.lock                   # Reproducible Bun dependencies
├── next.config.ts             # Next.js, image, and Turbopack configuration
├── package.json               # Dependencies and project scripts
└── tsconfig.json              # TypeScript configuration
```

## Getting Started

### Prerequisites

- Node.js 20 or newer
- Bun 1.3 or newer (recommended)
- npm as an alternative package manager

### Clone the Repository

```bash
git clone https://github.com/kobirul5/skin_care_client.git
cd skin_care_client
```

### Install Dependencies

Using Bun:

```bash
bun install
```

Using npm:

```bash
npm install
```

### Start the Development Server

Using Bun:

```bash
bun dev
```

Using npm:

```bash
npm run dev
```

The application will be available at [http://localhost:3000](http://localhost:3000).

## Available Scripts

| Script | Description |
|---|---|
| `bun dev` | Start the Next.js development server |
| `bun run build` | Create an optimized production build |
| `bun run start` | Start the production server |
| `bun run lint` | Run ESLint across the project |

npm users should prefix each script with `npm run`, for example `npm run build` or `npm run lint`.

## Production Build

Create the production build:

```bash
bun run build
```

Start the built application:

```bash
bun run start
```

For npm:

```bash
npm run build
npm run start
```

## Image Configuration

The project uses local assets in `public/` and supports remote Unsplash images.

- Place new local assets in the appropriate folder under `public/`
- Reference local assets using root-relative paths (e.g., `/logo/logo.png`)
- `next.config.ts` permits remote images from `images.unsplash.com`
- Add any additional external image hosts to `next.config.ts` when using Next.js `Image`

## Development Guidelines

- Keep reusable UI components in `src/components/shared/`
- Keep page files in `src/app/` thin and compose UI from components
- Use the `@/*` path alias for imports from `src/`
- Run linting and a production build before committing changes

## Deployment

The project can be deployed on Vercel or any platform supporting Next.js 16.

For Vercel deployment:

1. Import the GitHub repository
2. Keep the root directory set to the repository root
3. Use the standard Next.js build configuration
4. Deploy the `main` branch

No environment variables are currently required for the default setup.

## Contributing

1. Create a feature branch from `main`
2. Make focused, well-documented changes
3. Run `bun run lint`
4. Run `bun run build`
5. Open a pull request with a clear summary and screenshots for UI changes

## License

License information has not been included in this repository yet.
