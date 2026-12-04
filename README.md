# Idea Machine — The Moon Devs

A focused AI-powered YouTube release packaging tool built for **The Moon Devs** (AI film & music studio). Turn a 1-line video idea into structured, copy-ready YouTube **titles**, **description**, and **hashtags** in seconds.

## Features

- **Studio Mode Switcher:** Tailor outputs for **AI Short Film**, **AI Music / Visualizer**, or **Studio BTS** (Behind-the-Scenes).
- **Structured YouTube Titles:** 4 distinct title angles (*Cinematic*, *Curiosity*, *Search / SEO*, *Minimalist*) with live `60`-character mobile truncation checks.
- **Live YouTube Preview Card:** Real-time feed card preview that updates as you click any generated title.
- **One-Click Copy & Full Package Export:** Copy individual sections or the entire YouTube package in one click.
- **Recent History:** Automatically saves your recent generations locally in the browser (`localStorage`).

## Tech Stack

- **Framework:** Next.js 16 (App Router) + TypeScript
- **Styling:** Tailwind CSS v4 (`#2B2D42`, `#8D99AE`, `#EDF2F4`, `#EF233C`, `#D90429`)
- **Icons:** Lucide React
- **AI Backend:** Google Gemini API (`gemini-3.5-flash-lite`) via `/api/generate` with structured JSON schema output

## Running Locally

1. Clone the repository and install dependencies:
   ```bash
   npm install
   ```
2. Create a `.env.local` file in the root directory:
   ```env
   GEMINI_API_KEY=your_google_gemini_api_key
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Live Demo & Recording

- **Live Link:** https://idea-machine-omega.vercel.app
- **Screen Recording:** `[Add your Loom / Google Drive video link here]`

## How I Built It

Built as a single-page Next.js App Router application so creators can generate and preview a full YouTube release package without leaving one screen. The `/api/generate` route sends studio-mode-specific prompts to Google Gemini (`gemini-3.5-flash-lite`) with a strict JSON response schema so the frontend always receives clean, structured cards ready for one-click copying and live previewing.
