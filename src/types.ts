export interface GenerationPreset {
  id: string
  name: string
  category: 'Educational' | 'Entertainment' | 'Gaming' | 'Tech & AI' | 'Shorts'
  format: '16:9' | '9:16'
  style: string
  voice: string
  prompt: string
  sampleVideoUrl: string
  tags: string[]
}

export interface VideoProject {
  id: string
  title: string
  description: string
  tags: string[]
  format: '16:9' | '9:16'
  style: string
  voice: string
  prompt: string
  videoUrl: string
  thumbnailUrl: string
  createdAt: string
  status: 'draft' | 'rendered' | 'published'
  duration: number
  youtubeVideoId?: string
  youtubeUrl?: string
  views?: number
  likes?: number
  pipelineLogs: string[]
}

export interface StudioConfig {
  openaiKey: string
  replicateKey: string
  googleClientId: string
  googleAccessToken: string
  youtubeChannelName: string
  autoPublish: boolean
  privacyStatus: 'public' | 'unlisted' | 'private'
  soundtrackStyle: 'electronic' | 'ambient' | 'cinematic' | 'upbeat' | 'none'
  fps: '24' | '30' | '60'
  resolution: '720p' | '1080p' | '4k'
}

export const PRESETS: GenerationPreset[] = [
  {
    id: 'yellow-truck',
    name: 'Yellow Truck Counting 1 to 10',
    category: 'Educational',
    format: '16:9',
    style: '3D Toddler Cartoon animation, bright vibrant pastel colors, ultra clean rendering',
    voice: 'Friendly Storyteller (Nova)',
    prompt: 'A cheerful yellow dump truck driving through a whimsical candy land, stopping at milestone signs numbered 1 to 10 with bouncy sound effects and balloons.',
    sampleVideoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    tags: ['kids', 'educational', 'counting', '3d cartoon', 'toddler learning']
  },
  {
    id: 'cyberpunk-city',
    name: 'Neo Tokyo Cyber Odyssey',
    category: 'Tech & AI',
    format: '16:9',
    style: 'Vibrant Anime Illustration, cinematic rain reflections, smooth motion',
    voice: 'Deep Cyberpunk Voice (Onyx)',
    prompt: 'Futuristic hovercraft zooming through neon-lit skyscrapers in Neo-Shibuya at night, holographic advertisements glowing through misty violet rain.',
    sampleVideoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    tags: ['cyberpunk', 'anime', 'futuristic', 'scifi', 'ai art']
  },
  {
    id: 'shorts-viral-fact',
    name: 'Deep Sea Mysteries: Giant Squid',
    category: 'Shorts',
    format: '9:16',
    style: 'Hyper-realistic 4K Ocean Documentary, bioluminescent dark underwater',
    voice: 'Dramatic Narrator (Echo)',
    prompt: 'A camera descending into the deepest trench of the Pacific Ocean encountering a colossal squid pulsing with electric blue bio-luminescence.',
    sampleVideoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyBlazes.mp4',
    tags: ['ocean', 'shorts', 'documentary', 'viral', 'mysteries']
  },
  {
    id: 'space-exploration',
    name: 'Interstellar Voyage to Kepler-452b',
    category: 'Tech & AI',
    format: '16:9',
    style: 'Cinematic Photorealistic Sci-Fi, IMAX space render',
    voice: 'Cosmic Guide (Alloy)',
    prompt: 'A colossal quantum explorer starship warp-jumping into the golden orbit of an Earth-like exoplanet with double ring systems.',
    sampleVideoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    tags: ['space', 'universe', 'astronomy', 'interstellar', 'scifi']
  },
  {
    id: 'viral-motivation',
    name: 'Relentless Grind Mindset',
    category: 'Shorts',
    format: '9:16',
    style: 'Dark Cinematic Moody, high contrast gold rim light, 8k slow motion',
    voice: 'Powerful Motivational Speaker (Fable)',
    prompt: 'Athlete training in a misty gym before sunrise, chalk powder bursting in golden spotlight, transitioning to roaring stadium victory.',
    sampleVideoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    tags: ['motivation', 'shorts', 'fitness', 'mindset', 'success']
  }
]
