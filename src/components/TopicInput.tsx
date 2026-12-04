"use client";

import { Loader2, Sparkles } from "lucide-react";
import { SAMPLE_PROMPTS, STUDIO_MODES } from "@/lib/mockData";
import { StudioMode } from "@/types/idea";

interface TopicInputProps {
  mode: StudioMode;
  topic: string;
  isLoading: boolean;
  onTopicChange: (value: string) => void;
  onSelectSample: (mode: StudioMode, topic: string) => void;
  onGenerate: () => void;
}

export function TopicInput({
  mode,
  topic,
  isLoading,
  onTopicChange,
  onSelectSample,
  onGenerate,
}: TopicInputProps) {
  const activeMode = STUDIO_MODES.find((m) => m.id === mode) ?? STUDIO_MODES[0];

  return (
    <div className="space-y-3 border-t border-[#8D99AE]/20 pt-6">
      <div className="flex items-center justify-between">
        <label
          htmlFor="topic-input"
          className="text-xs font-bold uppercase tracking-wider text-[#2B2D42]"
        >
          WHAT IS YOUR VIDEO ABOUT?
        </label>
        <span className="text-xs font-bold text-[#D90429]">
          {activeMode.label}
        </span>
      </div>

      <div className="rounded-2xl border border-[#8D99AE]/30 bg-[#EDF2F4]/35 p-4 transition focus-within:border-[#D90429] focus-within:bg-white">
        <textarea
          id="topic-input"
          rows={3}
          value={topic}
          onChange={(e) => onTopicChange(e.target.value)}
          placeholder={activeMode.placeholder}
          className="w-full resize-none bg-transparent text-sm text-[#2B2D42] placeholder-[#8D99AE] focus:outline-none sm:text-base"
        />

        <div className="mt-3 flex flex-col gap-3 border-t border-[#8D99AE]/20 pt-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-[#8D99AE]">
              Try an example:
            </span>
            {SAMPLE_PROMPTS.map((sample) => (
              <button
                key={sample.label}
                type="button"
                onClick={() => onSelectSample(sample.mode, sample.topic)}
                className="rounded-full border border-[#8D99AE]/30 bg-white px-3 py-1 text-xs font-medium text-[#2B2D42] transition hover:border-[#D90429]/60 hover:text-[#D90429]"
              >
                {sample.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onGenerate}
            disabled={isLoading || !topic.trim()}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#EF233C] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#D90429]/20 transition hover:bg-[#D90429] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Generating...</span>
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                <span>Generate YouTube Package</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
