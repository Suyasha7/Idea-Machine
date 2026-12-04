import { StudioMode } from "@/types/idea";

const MODE_GUIDELINES: Record<StudioMode, string> = {
  film: `Mode: AI Short Film.
- Titles should feel cinematic, intriguing, or festival-worthy (avoid cheesy clickbait like "YOU WON'T BELIEVE").
- Description should include a punchy 2-line hook, a short story logline, a "Chapters" placeholder block, and a "Credits" placeholder block.`,
  music: `Mode: AI Music / Visualizer.
- Titles should highlight mood, genre, setting, or track name naturally based on the user's topic.
- Description should include a vibe-setting 2-line intro, a "Stream / Download" links placeholder (Spotify, Apple Music), and "Track Details" (Genre, Mood).`,
  bts: `Mode: Studio Behind-the-Scenes (BTS).
- Titles should clearly communicate the creative/technical workflow takeaway or problem solved.
- Description should include what viewers will learn, a "Timestamps" placeholder block, and a "Tools Mentioned" placeholder block.`,
};

export function buildGeminiPrompt(mode: StudioMode, topic: string): string {
  return `You are a YouTube creative producer.
Turn the user's video topic into a ready-to-publish YouTube release package.

${MODE_GUIDELINES[mode]}

Topic: "${topic}"

Requirements:
1. "titles": Return exactly 4 distinct title options, each with "text" and "angle" ("Cinematic", "Curiosity", "Search / SEO", "Minimalist"). Keep at least 2 titles under 60 characters so they don't truncate on mobile.
2. "description": Return a clean, well-spaced YouTube description with line breaks and relevant placeholders tailored strictly to the user's topic.
3. "hashtags": Return 5 relevant, specific hashtags starting with "#" based strictly on the user's topic and video content. Do NOT include "#TheMoonDevs", "#MoonDevs", or "#AIVisualizer" unless the user explicitly mentioned them in the topic.`;
}
