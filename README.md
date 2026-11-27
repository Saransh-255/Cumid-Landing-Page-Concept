# Cumid Landing Page Concept

An interactive, high-fidelity 3D landing page concept for **Cumid** tactile notepads. Featuring realistic Three.js rendering of top-spiral notebooks, authentic 0.5mm pen writing and erasing directly on ruled paper, custom cover designs, and a minimal single-screen aesthetic.

## ✨ Features

- **Interactive 3D Spiral Notebook**:
  - Photorealistic Three.js rendering with 11 wire spiral coils, beveled paper block, and realistic shadows.
  - Realistic cover flip animation exposing the inner ruled notebook sheet.
  - 360° auto-rotation inspection mode and manual 3D orbit controls.
- **Realistic 0.5mm Pen Simulation**:
  - Physically calibrated 0.5mm stroke size (`4.27px` canvas resolution).
  - Raycast pointer drawing directly on the 3D paper surface.
  - Gel ink colors: Navy Gel (`#1e3a8a`), Jet Black (`#18181b`), Crimson Red (`#dc2626`), and Emerald Green (`#059669`).
  - Integrated eraser and canvas clearing tools.
  - Matte paper finish eliminating specular reflection hotspots.
- **Curated Cover Collection**:
  - Six custom designs: *Lavender Bloom*, *Soft Looks, Strong Opinions*, *Plans in Overdrive*, *Kal Se Productive*, *Boo. Whatever.*, and *Desi by Default*.
  - Smooth carousel navigation with active indicator dots.
- **Minimalist Aesthetic & Seamless UX**:
  - Warm beige palette (`#f7f4ee`) adhering to clean editorial design standards.
  - Custom brand logo integration in navbar.
  - Expandable bottom card revealing pricing details (₹149, MRP ₹200, Save ₹51), delivery terms, and preorder CTA with celebratory confetti.

## 🛠️ Tech Stack

- **Framework**: [React 18](https://react.dev/) + [Vite 6](https://vitejs.dev/)
- **3D Graphics**: [Three.js](https://threejs.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Motion & Icons**: [Framer Motion](https://www.framer.com/motion/) + [Lucide React](https://lucide.dev/)
- **Interactivity**: HTML5 Canvas texture streaming + [Canvas Confetti](https://www.npmjs.com/package/canvas-confetti)

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm, yarn, or pnpm

### Installation

1. Clone or navigate to the repository:
   ```bash
   git clone <repo-url>
   cd "Cumid Landing Page Concept"
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the local development server:
   ```bash
   npm run dev
   ```

4. Open your browser at `http://localhost:5173/`.

### Building for Production

```bash
npm run build
```

The production assets will be built to the `dist/` directory.

## 📁 Architecture & Code Organization

```
src/
├── constants/
│   └── pen.js               # 0.5mm pen stroke width and gel ink color palettes
├── data/
│   └── notepads.js          # Notebook design metadata, pricing, and specs
├── three/
│   ├── setupScene.js        # Three.js scene, camera, lights, shadows, and resize handler
│   └── notepadFactory.js    # Parametric 3D notebook assembly (cover, pages, coils)
├── utils/
│   └── textureGenerator.js  # Procedural ruled notebook sheet & writable canvas
├── components/
│   ├── Navbar.jsx           # Minimal header with Cumid logo
│   ├── ViewerControls.jsx   # Top-right 3D controls (Pen, Flip, 360°, Reset)
│   ├── PenToolbar.jsx       # Floating 0.5mm pen dock and swatch selector
│   ├── ProductInfoCard.jsx  # Expandable pricing card & preorder action
│   └── Notepad3DViewer.jsx  # Three.js canvas & pointer raycasting coordinator
├── App.jsx                  # Top-level application coordinator
└── main.jsx                 # Application entry point
```

## 📄 License

MIT
