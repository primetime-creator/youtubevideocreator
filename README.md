# AI Video Creator with YouTube Automation Studio v2

An autonomous, full-stack AI Video Creation and YouTube Automation Suite built with **TanStack Start**, **React 19**, **Vite**, and **Tailwind CSS**.

## Overview

This application streamlines the entire content creation and YouTube publishing lifecycle into a unified, high-performance interface:

- **AI Engine Configuration**: Securely manage credentials for OpenAI (GPT-4o Script/SEO engine), Replicate/Video Diffusion models, and Google OAuth Client IDs with local sandbox persistence.
- **Visual Video Generator**: Support for **16:9 YouTube Standard** and **9:16 YouTube Shorts**, customizable visual styles (3D Toddler Cartoon, Anime, 4K Documentary, Sci-Fi IMAX, Moody Cinematic, Vintage 90s VHS), and multi-voice synthesis engines.
- **Live AI Pipeline Terminal**: Real-time progress feedback through synthesis stages (Script Generation → Neural Video Diffusion → Soundtrack & Voice Muxing → Container Packaging).
- **Custom HTML5 Video Player**: Integrated aspect-ratio-aware player with scrub controls, audio muting, fullscreen mode, and direct MP4 export.
- **YouTube SEO Metadata Suite**: Generates high-CTR video titles, comprehensive descriptions with timestamps and hashtags, and algorithmic tag packages with one-click copy buttons.
- **Direct YouTube Automation Dispatch**: Connects with YouTube Data API v3 scope (`https://www.googleapis.com/auth/youtube.upload`) to automate public, unlisted, or private video publishing directly to channels.
- **Project Archive & History**: Persistent storage of past video prompts, compiled assets, and YouTube publication records.

## Tech Stack

- **Framework**: TanStack Start (React 19)
- **Styling**: Tailwind CSS 4 + Lucide Icons + Google Fonts (*Plus Jakarta Sans* & *JetBrains Mono*)
- **Routing**: TanStack Router with file-based routing
- **Deployment**: Netlify

## Running Locally

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:3000` or Netlify dev port `http://localhost:8889` to explore the application.
