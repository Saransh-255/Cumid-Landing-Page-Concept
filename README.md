# Cumid — Pocket Diaries & Tactile Notepads

An interactive, high-fidelity 3D editorial web experience for **Cumid** tactile pocket diaries. Built natively with **Astro 5**, **React 18**, and **Three.js**. Featuring physically calibrated Three.js rendering of top-spiral notebooks, authentic 0.5mm pen handwriting and erasing directly on ruled paper, custom cover designs, and a refined single-screen aesthetic.

## ✨ Features

- **Interactive 3D Spiral Notebook**:
  - Photorealistic Three.js rendering with 11 wire spiral coils, beveled paper block, and realistic shadows.
  - Realistic cover flip animation exposing the inner ruled notebook sheet and Ex Libris bookplate.
  - 360° auto-rotation inspection mode and manual 3D orbit controls.
- **Realistic 0.5mm Pen Simulation**:
  - Physically calibrated 0.5mm stroke size (`4.27px` canvas resolution).
  - Raycast pointer drawing directly on the 3D paper surface.
  - Gel ink colors: Navy Gel (`#16325c`), Jet Black (`#18181b`), Crimson Red (`#b91c1c`), and Emerald Green (`#14532d`).
  - Integrated eraser and canvas clearing tools.
  - Matte paper finish eliminating specular reflection hotspots.
- **Curated Cover Collection**:
  - Six custom designs: *Lavender Bloom*, *Soft Looks, Strong Opinions*, *Plans in Overdrive*, *Kal Se Productive*, *Boo. Whatever.*, and *Desi by Default*.
  - Smooth carousel navigation with active indicator dots.
- **Editorial Typography & Unobstructed Layout**:
  - 1:1 match to editorial design standards with Newsreader Italic (`#3c2b55`), Inter Bold (`#000000`), and tracked geometric overlines (`#534a56`).
  - First render positioned dynamically at 67% screen X with ~180px clearance from the welcome text.
  - Smoothly transitions to centered 50% X when scrolling between renders.
- **Minimalist Aesthetic & Seamless UX**:
  - Warm beige palette (`#f7f4ee`) adhering to clean editorial design standards.
  - Custom brand logo integration in navbar.
  - Expandable bottom card revealing pricing details (₹149, MRP ₹200, Save ₹51), delivery terms, and preorder CTA with celebratory confetti.
  - Mobile responsive design with dynamic viewport (`100dvh`), `viewport-fit=cover`, and Android navigation bar safe area clearance.

## 🛠️ Tech Stack

- **Framework**: [Astro 5](https://astro.build/) (Island Architecture)
- **UI & Islands**: [React 18](https://react.dev/) via `@astrojs/react`
- **3D Graphics**: [Three.js](https://threejs.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) via `@astrojs/tailwind`
- **Motion & Icons**: [Framer Motion](https://www.framer.com/motion/) + [Lucide React](https://lucide.dev/)
- **Interactivity**: HTML5 Canvas texture streaming + [Canvas Confetti](https://www.npmjs.com/package/canvas-confetti)

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm, pnpm, or yarn

### Installation

1. Clone or navigate to the repository:
   ```bash
   git clone https://github.com/Saransh-255/Cumid-Landing-Page-Concept.git
   cd Cumid-Landing-Page-Concept
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the local development server:
   ```bash
   npm run dev
   ```

4. Open your browser at `http://localhost:4321/` (or the port reported by Astro).

### Building for Production

```bash
npm run build
```

The production assets will be built statically to the `dist/` directory. You can preview the production build locally with:

```bash
npm run preview
```

## 📁 Architecture & Code Organization

```
.
├── astro.config.mjs         # Astro configuration with React and Tailwind integrations
├── tailwind.config.mjs      # Tailwind CSS design system configuration
├── tsconfig.json            # TypeScript / Astro configuration
├── package.json             # Scripts and dependencies
├── public/
│   ├── covers/              # Notebook front cover artworks
│   └── logo.png             # Cumid brand logo
└── src/
    ├── layouts/
    │   └── Layout.astro     # Base HTML layout with SEO metadata & Google Fonts
    ├── pages/
    │   └── index.astro      # Root landing page hosting the interactive React island
    ├── components/
    │   ├── App.jsx          # Top-level state coordinator (transitions, active edition)
    │   ├── Navbar.jsx       # Header with Cumid logo & responsive nav links
    │   ├── WelcomeHeadline.jsx # Editorial typography hero
    │   ├── Notepad3DViewer.jsx # Three.js canvas, raycasting, and render loop
    │   ├── ViewerControls.jsx  # 3D controls (Take a note, Flip cover, 360°, Reset)
    │   ├── PenToolbar.jsx   # Floating 0.5mm pen dock and color swatch selector
    │   └── ProductInfoCard.jsx # Expandable pricing drawer and preorder action
    ├── constants/
    │   └── pen.js           # 0.5mm pen stroke width and gel ink color palettes
    ├── data/
    │   └── notepads.js      # Notebook design metadata, pricing, and specs
    ├── styles/
    │   └── global.css       # Global styles, Tailwind directives, and typography classes
    ├── three/
    │   ├── setupScene.js    # Three.js scene, camera, lights, shadows, and resize observer
    │   └── notepadFactory.js # Parametric 3D notebook assembly & GPU disposal
    └── utils/
        └── textureGenerator.js # Procedural ruled notebook sheet & writable canvas
```

## 📄 License

MIT
