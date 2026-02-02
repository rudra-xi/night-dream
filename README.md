# 🌌 NightDream - Surreal Visual Gallery 🌌

An immersive digital gallery experience designed to showcase artwork through seamless motion and atmospheric design. It transforms a traditional grid into a living, infinite tapestry of visual storytelling.

---

![Night Dream preview](public/preview.png)
**Live Demo:** [Night Dream](https://night-dream-peach.vercel.app/)
---

## Features ✨

- **Infinite Scroll Engine**: Seamlessly looping horizontal rows powered by GSAP for a never-ending browsing experience.
- **Dynamic Previews**: Full-screen, low-opacity background previews that sync instantly with user selection.
- **Organic Layouts**: A custom pattern-based grid system that uses negative space to create a curated, non-rigid aesthetic.
- **Atmospheric UI**: A high-contrast, dark-mode focused design optimized for visual immersion.
- **Performance Optimized**: Leveraging Next.js image optimization for lightning-fast delivery of high-quality assets.

---

## Concept 🎭

**Night Dream** is an immersive digital gallery experience designed to showcase artwork through seamless motion and atmospheric design. It transforms a traditional grid into a living, infinite tapestry of visual storytelling.

Beyond a simple image viewer, this project explores the intersection of **cinematic motion** and **user-driven exploration**. By utilizing non-linear grid patterns and multi-directional infinite loops, it breaks the rigidity of standard web layouts. Every interaction—from hovering over a thumbnail to selecting a portrait—is designed to feel fluid and deliberate, turning a portfolio into an atmospheric journey through shadow and light.

The core philosophy is "Experience over Utility," where the interface recedes to allow the photography to remain the sole focus, supported by a minimalist but high-impact typographic overlay.

---

## Layout & interaction 🗺️

- The UI is organized into 2 sections:
    - **Front Section**: An interactive grid of floating thumbnails arranged in multi-directional scrolling rows.
    - **Back Section**: A full-screen, atmospheric preview that serves as the cinematic backdrop for the selected piece.
- The gallery is auto-scroll-driven: as users select the image, the background preview and typographic title transition smoothly to the new state.
- Users can change the active artwork by:
    - Clicking/tapping any thumbnail in the scrolling front grid.
    - Interacting with the floating elements to trigger state changes across the immersive environment.

### Implementation notes

- Pages and layout live under `src/app/` (e.g. `src/app/page.tsx` and `src/app/layout.tsx`).
- Interactive pieces are built as components under `src/components/` (e.g. a `Navigation` and `ImageScroll` component).
- Infinite scrolling hook: `src/hooks/useInfiniteScroll` — integrates Infinite Scroll for refined scroll behavior using GSAP.
- Animation utilities: Third‑party GSAP config under `src/lib/`.
- Image assets: `public/images/` — the fifteen model portrait (`model-portrait-01` → `model-portrait-015`) power the preview and thumbnails.

---

## Tech Stack 🛠️

![Next.js](https://img.shields.io/badge/Next.js-000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React 19](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![GSAP](https://img.shields.io/badge/GSAP-88CE02?style=for-the-badge&logo=greensock&logoColor=white)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS_4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Biome](https://img.shields.io/badge/Biome-60A5FA?style=for-the-badge&logo=biome&logoColor=white)

### Next.js Highlights

- **App Router**: Modern routing architecture for better performance and layout management.
- **Image Optimization**: Utilizing `next/image` for automatic resizing, lazy loading, and WebP conversion.
- **Client & Server Components**: Strategic separation of concerns to minimize client-side JavaScript.

---

## Getting Started 🏁

This project uses **Bun** for package management and execution.

### Installation

```bash
# Clone the repository
git clone https://github.com/rudra-xi/night-dream.git

# Navigate to project
cd night-dream

# Install dependencies
bun install
```

### Development

```bash
# Start the development server
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result. The page will automatically reload when you make changes to the code. You can also view any build errors or lint warnings in the console.

### Available Scripts

- `npm run dev` / `bun run dev` – Start the development server.
- `npm run build` / `bun run build` – Create an optimized production build.
- `npm run start` / `bun run start` – Run the production server.
- `npm run lint` / `bun run lint` – Lint the project with Biome.
- `npm run format` / `bun run format` – Format code (Biome / Prettier).

---

## Project Structure 📁

```plaintext
night-dream/
├── public/                # Static assets & branding
│   ├── images/            # Showcase photography (model-portrait-01 to 15)
│   └── og-image.jpg       # Social media preview
├── src/
│   ├── app/               # Next.js App Router
│   │   ├── layout.tsx     # Global layout & metadata
│   │   ├── globals.css    # Global CSS
│   │   └── page.tsx       # Main landing page entry
│   ├── components/        # Reusable UI components
│   │   ├── ImageSidebar.tsx
│   │   └── MainPreview.tsx
│   ├── assets/            # Name Import of the WEBP images
│   ├── hooks/             # Custom Hooks
│   ├── lib/               # Third-party configurations (GSAP setup)
│   ├── types/             # TypeScript definitions
│   └── constants/         # App-wide static data
├── biome.json             # Linting & code formatting
├── bun.lock               # Bun lockfile
├── next.config.ts         # Project configuration
└── package.json           # Dependencies & scripts
```

---

## Author 🧑‍🦱

[![GitHub](https://img.shields.io/badge/GitHub_RudraXi-%23121011.svg?logo=github&logoColor=white)](https://github.com/rudra-xi)

### Contact

[![Instagram](https://img.shields.io/badge/Instagram_%40Rudra.Xii-%23E4405F.svg?logo=Instagram&logoColor=white)](https://www.instagram.com/rudra.xii/)
[![LinkedIn](https://custom-icon-badges.demolab.com/badge/LinkedIn_Goutam-0A66C2?logo=linkedin-white&logoColor=fff)](https://www.linkedin.com/in/goutam-rudraxi)

---

## License 🪪

This project is licensed under the MIT License. See the [![License: MIT](https://img.shields.io/badge/License-MIT-lightgreen.svg)](./LICENSE.md) file for more information.
