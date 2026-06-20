# Divya Rathod - Portfolio

A modern, dark-themed developer portfolio built with Next.js, TypeScript, and Tailwind CSS.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build for Production

```bash
npm run build
npm start
```

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home - Hero section with introduction |
| `/about` | About - Background and career focus |
| `/experience` | Work experience timeline |
| `/projects` | Project showcase |
| `/skills` | Technical skills by category |
| `/education` | Education timeline |
| `/contact` | Contact info and message form |

## Updating Content

All portfolio content lives in a single file: [`data/portfolio.ts`](data/portfolio.ts).

Edit text, experience, projects, skills, and education there - no need to touch individual pages.

### Adding a Profile Photo

1. Place your photo in the `public/` folder (for example, `public/profile.jpg`).
2. Update `data/portfolio.ts`:

```ts
photo: "/profile.jpg",
```

### Adding Social Links

Update `data/portfolio.ts`:

```ts
github: "https://github.com/yourusername",
linkedin: "https://linkedin.com/in/yourprofile",
```

### Adding Project Links

For each project in `data/portfolio.ts`:

```ts
liveUrl: "https://your-demo-url.com",
repoUrl: "https://github.com/yourusername/project",
```

Set a link to `null` to show a "Coming soon" placeholder.

## Tech Stack

- **Next.js 16** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion** - page animations
- **Lucide React** - icons

## Deploy

Deploy on [Vercel](https://vercel.com):

```bash
npx vercel
```

Alternatively, connect the GitHub repository to Vercel for automatic deployments.
