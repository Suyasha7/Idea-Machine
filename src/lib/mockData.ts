import { IdeaPackage, SamplePrompt, StudioMode } from "@/types/idea";

export const STUDIO_MODES: {
  id: StudioMode;
  label: string;
  subtitle: string;
  placeholder: string;
}[] = [
  {
    id: "film",
    label: "AI Short Film",
    subtitle: "Cinematic stories & visual worlds",
    placeholder:
      "e.g. A 2-minute sci-fi short film about a lonely robot on Mars discovering an old cassette tape...",
  },
  {
    id: "music",
    label: "AI Music / Visualizer",
    subtitle: "Mood, sound & discovery",
    placeholder:
      "e.g. A moody cyberpunk synthwave track with neon rain visuals for late-night coding...",
  },
  {
    id: "bts",
    label: "Studio BTS",
    subtitle: "Process, tutorials & craft",
    placeholder:
      "e.g. How we created consistent characters across 12 AI film shots using our studio pipeline...",
  },
];

export const SAMPLE_PROMPTS: SamplePrompt[] = [
  {
    mode: "film",
    label: "Lonely Robot on Mars",
    topic:
      "A 2-minute sci-fi AI short film about a lonely maintenance robot on Mars discovering a human voice recording",
  },
  {
    mode: "music",
    label: "Cyberpunk Synth Track",
    topic:
      "A nocturnal cyberpunk synthwave track with a rainy Tokyo neon alley AI visualizer",
  },
  {
    mode: "bts",
    label: "AI Film Character Pipeline",
    topic:
      "Behind the scenes: how The Moon Devs keeps AI film characters consistent across every scene",
  },
];

export const MOCK_RESULTS: Record<StudioMode, IdeaPackage> = {
  film: {
    id: "mock-film-1",
    mode: "film",
    topic:
      "A 2-minute sci-fi AI short film about a lonely maintenance robot on Mars discovering a human voice recording",
    titles: [
      { text: "The Last Signal on Mars | AI Short Film", angle: "Cinematic" },
      {
        text: "Why This Mars Robot Kept Playing One Cassette Tape",
        angle: "Curiosity",
      },
      {
        text: "Alone on the Red Planet — 2-Min Sci-Fi AI Short Film",
        angle: "Search / SEO",
      },
      { text: "ECHO-9", angle: "Minimalist" },
    ],
    description: `Long after the colonies went silent, one maintenance unit kept sweeping the dust—until it found a voice from home.

Watch "ECHO-9", an original 2-minute sci-fi short film crafted by The Moon Devs.

⏱️ Chapters
00:00 — Dust & Routine
00:42 — The Discovery
01:18 — The Voice Recording
01:50 — Final Transmission

🎬 Credits & AI Pipeline
• Direction & Story: The Moon Devs
• Visuals & Motion: [Add Video Model / Pipeline]
• Sound Design & Score: [Add Audio Tools]

🔔 Subscribe for new AI short films, music releases, and studio breakdowns every week.`,
    hashtags: [
      "#AIShortFilm",
      "#SciFiShort",
      "#AIFilmmaking",
      "#Mars",
      "#TheMoonDevs",
    ],
    createdAt: new Date().toISOString(),
  },
  music: {
    id: "mock-music-1",
    mode: "music",
    topic:
      "A nocturnal cyberpunk synthwave track with a rainy Tokyo neon alley AI visualizer",
    titles: [
      {
        text: "NEON RAIN (2099) — Cyberpunk Synthwave | AI Visualizer",
        angle: "Cinematic",
      },
      {
        text: "Music for Walking Alone in Rainy Tokyo at 2 AM",
        angle: "Curiosity",
      },
      {
        text: "Dark Cyberpunk Synthwave Mix | Late Night Focus & Coding",
        angle: "Search / SEO",
      },
      { text: "02:00 AM IN SHINJUKU", angle: "Minimalist" },
    ],
    description: `Turn off the lights and let the analog synths take over. "NEON RAIN (2099)" is a nocturnal synthwave release paired with a custom AI rain visualizer by The Moon Devs.

🎧 Stream / Download
• Spotify: [Add Spotify Link]
• Apple Music: [Add Apple Music Link]
• SoundCloud: [Add SoundCloud Link]

🎹 Track Details
• Genre: Dark Synthwave / Retrowave
• Mood: Nocturnal, Cinematic, Focus
• Visuals: [Add AI Visualizer Pipeline]

💬 Drop a comment if this track kept you company during a late-night build.`,
    hashtags: [
      "#Synthwave",
      "#CyberpunkMusic",
      "#AIVisualizer",
      "#LateNightVibes",
      "#TheMoonDevs",
    ],
    createdAt: new Date().toISOString(),
  },
  bts: {
    id: "mock-bts-1",
    mode: "bts",
    topic:
      "Behind the scenes: how The Moon Devs keeps AI film characters consistent across every scene",
    titles: [
      {
        text: "How We Keep AI Characters Consistent Across Every Shot",
        angle: "Search / SEO",
      },
      {
        text: "The Trick That Fixed Our AI Short Film Continuity",
        angle: "Curiosity",
      },
      {
        text: "Inside Our AI Film Pipeline: Character Lock Breakdown",
        angle: "Cinematic",
      },
      { text: "NO MORE FACE DRIFT", angle: "Minimalist" },
    ],
    description: `One of the hardest parts of AI filmmaking is keeping your lead character looking identical from shot to shot. Here is the exact 4-step workflow we use inside The Moon Devs studio.

📌 What You'll Learn
00:00 — Why character drift happens
01:15 — Building a clean reference sheet
02:40 — Lighting & lens prompt locking
04:10 — Final composite in our short film

🛠️ Tools Mentioned
• [Tool 1]
• [Tool 2]

👇 Tell us what part of our AI film or music workflow we should break down next!`,
    hashtags: [
      "#AIFilmmaking",
      "#BehindTheScenes",
      "#AICreator",
      "#FilmPipeline",
      "#TheMoonDevs",
    ],
    createdAt: new Date().toISOString(),
  },
};
