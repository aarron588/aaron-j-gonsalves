# Aaron — Dark Editorial Portfolio

A sleek, zero-build portfolio website tailored for a **Full-Stack Software Engineer & Creative Developer**. Built with semantic HTML5, modern CSS3, and vanilla JavaScript—ready to preview instantly by opening `index.html`.

## Features

- **Dark Editorial Aesthetic** — Deep obsidian charcoal canvas, warm champagne-gold accents, `Instrument Serif` + `Inter` + `JetBrains Mono` typography, subtle ambient film grain, and refined scroll reveals.
- **Interactive Project Archive** — Filterable by discipline (`All`, `Full-Stack`, `Creative Dev`, `SaaS`, `WebGL / UI`) with both an **Editorial Grid** and a **Compact Index List** featuring a floating hover preview on desktop.
- **Case Study Modal** — Click any project to inspect client metadata, metrics, engineering challenges, architecture approach, tech stack, and links (keyboard `Esc` supported).
- **Single-File Content Editing** — Update your bio, stats, projects, services, experience, stack, testimonials, email, and social links in [`js/data.js`](js/data.js) without touching layout code.
- **Freelance-Ready Sections** — Services overview, engagement models (Sprint, Retainer, Full-Time), copy-to-clipboard email with toast confirmation, live local time readout, and a validated project inquiry form.
- **Accessible & Responsive** — Semantic landmarks, focus states, reduced-motion support, mobile navigation drawer, and responsive breakpoints down to phone widths.

## Project Structure

```text
├── index.html          # Main markup & case study modal shell
├── css/
│   └── styles.css      # Design tokens, dark editorial layout, animations
├── js/
│   ├── data.js         # Centralized editable portfolio content
│   └── app.js          # Rendering, filtering, view toggle, modal, form logic
└── assets/             # Editorial portrait & project thumbnail imagery
```

## Quick Customization

1. **Edit your details & projects**: Open `js/data.js` and update `window.PORTFOLIO_DATA`.
2. **Swap imagery**: Replace images in `assets/` (keep the same filenames, or update the paths in `js/data.js`).
   - Portrait: `3:4` or `4:5` aspect ratio (`assets/studio-portrait.jpg`)
   - Projects: `16:10` or `16:9` aspect ratio (`assets/project-*.jpg`)
3. **Connect the contact form**: In `js/app.js`, replace the demo submission block inside `setupInquiryForm()` with a `fetch()` POST to [Formspree](https://formspree.io), [Web3Forms](https://web3forms.com), or your own backend API.
4. **Colors & Typography**: Adjust CSS custom properties at the top of `css/styles.css`.

## Deploy

This is a static site with no application build step. The Render Blueprint stages the site files in `dist/` and publishes that directory. To deploy it:

1. Push `render.yaml` to the `main` branch on GitHub.
2. In the [Render Dashboard](https://dashboard.render.com/), choose **New → Blueprint** and connect this repository.
3. Render reads [`render.yaml`](render.yaml) and creates the static site. After the first deploy, pushes to `main` deploy automatically.

The site can also be deployed by pointing another static host at the repository root.
