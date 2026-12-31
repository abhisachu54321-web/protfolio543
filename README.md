# ABHI543 — Abhishek S. Portfolio

Personal portfolio website for **Abhishek S. (ABHI543)**, built with React, TypeScript, Vite, and Tailwind CSS.

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons:** Lucide React

## Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended)

## Run Locally

1. Install dependencies:
   ```bash
   npm install --legacy-peer-deps
   ```
   *(Using `--legacy-peer-deps` resolves the `esbuild` optional peer dependency range in `package.json`.)*

2. Start the development server:
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:3000`.

## Available Scripts

- `npm run dev` — Start the Vite development server on port `3000`
- `npm run build` — Build the production bundle into `dist/`
- `npm run preview` — Preview the production build locally
- `npm run lint` — Run TypeScript type checking (`tsc --noEmit`)
