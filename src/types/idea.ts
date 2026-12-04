export type StudioMode = "film" | "music" | "bts";

export interface TitleOption {
  text: string;
  angle: string;
}

export interface IdeaPackage {
  id: string;
  mode: StudioMode;
  topic: string;
  titles: TitleOption[];
  description: string;
  hashtags: string[];
  createdAt: string;
}

export interface SamplePrompt {
  mode: StudioMode;
  label: string;
  topic: string;
}
