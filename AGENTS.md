# AGENTS.md

This document provides architectural guidance and conventions for AI agents and developers working on this project.

## Project Architecture

This application is an AI Video Creation & YouTube Automation Studio built on TanStack Start (React 19) and deployed to Netlify.

### Key Directories

```
├── src
│   ├── components
│   │   ├── EngineConfigModal.tsx  # API key management (OpenAI, Replicate, Google Client ID, Render settings)
│   │   ├── HistoryDrawer.tsx      # Archive drawer of previous video generation projects
│   │   ├── PipelineStatusBox.tsx  # Real-time console terminal logging AI synthesis stages
│   │   ├── SeoMetadataBlock.tsx   # SEO-optimized title, description, and hashtags package
│   │   ├── StudioControls.tsx     # Format (16:9, 9:16), style presets, voice selector, prompt input
│   │   ├── VideoPlayer.tsx        # Aspect-aware custom HTML5 video player with timeline & download
│   │   └── YouTubePublisher.tsx   # Google OAuth connection and YouTube Data API v3 publishing
│   ├── routes
│   │   ├── __root.tsx             # Root layout, fonts, meta headers
│   │   └── index.tsx              # Main studio dashboard coordinating generation & upload states
│   ├── router.tsx                 # TanStack Router instance
│   ├── styles.css                 # Custom scrollbars, glow animations, fonts & Tailwind directives
│   └── types.ts                   # VideoProject, StudioConfig, and GenerationPreset definitions
├── public/                        # Static assets
└── netlify.toml                   # Netlify configuration
```

## Conventions & Best Practices

1. **State Persistence**: Browser `localStorage` holds API keys, tokens, settings, and generation project history (`app_openai`, `app_replicate`, `app_gclient`, `app_gtoken`, `app_projects_history`).
2. **Styling**: Dark-mode primary color palette using Tailwind CSS with Slate/Indigo/Emerald/Rose accents. Custom typography uses *Plus Jakarta Sans* for UI and *JetBrains Mono* for system logs/metadata.
3. **YouTube Integration**: Direct Google OAuth 2.0 Implicit Grant flow (`scope=https://www.googleapis.com/auth/youtube.upload`) with fallback sandbox simulation for offline or rapid testing.
