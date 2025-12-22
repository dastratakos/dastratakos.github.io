# Personal Website

A modern, sleek, fully responsive personal website built with Next.js, TypeScript, and Tailwind CSS. Designed for static hosting on GitHub Pages.

## Features

- **100% Static Export** - Compatible with GitHub Pages
- **Dark Mode** - Defaults to dark mode based on system preference
- **Fully Responsive** - Mobile-first design that works on all devices
- **Modern Design** - Minimalist, high-end tech aesthetic
- **Performance Optimized** - Static generation for fast loading

## Tech Stack

- Next.js 14 (App Router with static export)
- TypeScript
- Tailwind CSS
- Next.js Image optimization (unoptimized for static export)

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Build for Production

```bash
npm run build
```

This will generate a static export in the `out/` directory, ready for GitHub Pages deployment.

## Deployment to GitHub Pages

1. Build the project: `npm run build`
2. The `out/` directory contains the static files
3. Configure GitHub Pages to serve from the `out/` directory or the root branch
4. Update the `basePath` in `next.config.js` if your site is not at the root (e.g., `/personal-website`)

## Customization

All content is centralized in `lib/data.ts`. Update the following:

- `personalInfo` - Name, headline, email, social links
- `aboutText` - About section content
- `experiences` - Work experience entries
- `projects` - Project showcase
- `skills` - Skills categorized by type
- `personalSection` - Personal/outside of work content

Images should be placed in `public/images/`:
- `headshot.jpeg` - Professional headshot for hero section
- `backhand.jpeg` - Tennis action photo for personal section

## Project Structure

```
├── app/
│   ├── globals.css       # Global styles and Tailwind
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Main page
├── components/
│   ├── Hero.tsx          # Hero section
│   ├── About.tsx         # About section
│   ├── Experience.tsx    # Experience timeline
│   ├── Projects.tsx      # Projects grid
│   ├── Personal.tsx      # Personal section
│   ├── Skills.tsx        # Skills grid
│   ├── Contact.tsx       # Contact section
│   └── Navigation.tsx    # Navigation bar
├── lib/
│   └── data.ts           # Centralized content data
└── public/
    └── images/           # Static images
```

## License

MIT

