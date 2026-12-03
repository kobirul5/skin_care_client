# Care Guide

<p align="center">
  <strong>A modern digital platform for business support, creative work, and technology services.</strong>
</p>

Care Guide is a polished, responsive business website built for a Bangladesh-based organization that combines back-office operations, web development, digital marketing, AI automation, and creative production.

The project is built with the Next.js App Router, React, and TypeScript, with a component-based landing page and reusable sections for company information, services, projects, team members, testimonials, articles, and contact conversion.

---

## Highlights

- Responsive landing page for desktop, tablet, and mobile
- Fixed floating navigation with smooth anchor links
- Dedicated sections for company, projects, services, approach, awards, team, culture, testimonials, journal, and contact
- Mobile-friendly navigation drawer
- Custom 404 page and Coming Soon experience
- Optimized local image assets and Next.js image support
- Unsplash image support for externally hosted visual content
- Motion effects and Lucide icon components
- SEO metadata and branded favicon configuration
- Strict TypeScript and ESLint setup

## Pages and Routes

| Route | Description |
|---|---|
| `/` | Main Care Guide landing page |
| `/#about` | Company overview |
| `/#projects` | Featured work and projects |
| `/#services` | Available business and technology services |
| `/#team` | Team and company culture |
| `/#journal` | Articles and journal content |
| `/#contact` | Contact section |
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
care_guide_client/
├── public/
│   ├── about/                 # About section assets
│   ├── home/                  # Projects, hero, journal, and award assets
│   └── logo/                  # Brand logo assets
├── src/
│   ├── app/
│   │   ├── layout.tsx         # Root layout and metadata
│   │   ├── page.tsx           # Home page
│   │   ├── not-found.tsx      # Custom 404 route
│   │   └── coming-soon/
│   │       └── page.tsx       # Coming Soon page
│   └── components/
│       ├── landing/           # Landing page sections and content
│       ├── not-found/         # 404 and Coming Soon components
│       └── shared/            # Shared navigation components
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
git clone https://github.com/kobirul5/care_guide_client.git
cd care_guide_client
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

The project uses a combination of local assets in `public/` and remote Unsplash images.

- Place new local assets in the appropriate folder under `public/`
- Reference local assets as root-relative paths, such as `/home/projects/1.png`
- The Next.js configuration permits remote images from `images.unsplash.com`
- Add other external image hosts to `next.config.ts` when using Next.js `Image`

## Development Guidelines

- Follow the existing section-based structure under `src/components/landing/`
- Keep reusable UI in `src/components/shared/`
- Keep page composition thin and place section markup in components
- Use the `@/*` alias for imports from `src/`
- Preserve the existing responsive and visual design patterns
- Run linting and a production build before submitting changes

## Deployment

The project can be deployed on Vercel or any platform that supports Next.js 16.

For Vercel deployment:

1. Import the GitHub repository
2. Keep the root directory set to the repository root
3. Use the standard Next.js build configuration
4. Deploy the main or production branch

No environment variables are currently required for the default setup.

## Contributing

1. Create a feature branch from the main branch
2. Make focused, well-documented changes
3. Run `bun run lint`
4. Run `bun run build`
5. Open a pull request with a clear summary and screenshots for UI changes

## License

License information has not been included in this repository yet.
