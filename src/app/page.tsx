"use client";

import { useEffect, useState } from "react";
import { AlertCircle, Sparkles } from "lucide-react";
import { Header } from "@/components/Header";
import { HistoryDrawer } from "@/components/HistoryDrawer";
import { ModeSwitcher } from "@/components/ModeSwitcher";
import { ParticleBackground } from "@/components/ParticleBackground";
import { ResultsPanel } from "@/components/ResultsPanel";
import { TopicInput } from "@/components/TopicInput";
import { YouTubePreview } from "@/components/YouTubePreview";
import { MOCK_RESULTS } from "@/lib/mockData";
import { IdeaPackage, StudioMode } from "@/types/idea";

const HISTORY_STORAGE_KEY = "moon_devs_idea_history";

export default function HomePage() {
  const [mode, setMode] = useState<StudioMode>("film");
  const [topic, setTopic] = useState<string>(MOCK_RESULTS.film.topic);
  const [result, setResult] = useState<IdeaPackage>(MOCK_RESULTS.film);
  const [selectedTitleIndex, setSelectedTitleIndex] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<IdeaPackage[]>([]);
  const [isHistoryOpen, setIsHistoryOpen] = useState<boolean>(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(HISTORY_STORAGE_KEY);
      if (saved) {
        setHistory(JSON.parse(saved));
      }
    } catch {
      // Ignore storage read errors
    }
  }, []);

  const saveToHistory = (item: IdeaPackage) => {
    setHistory((prev) => {
      const next = [item, ...prev.filter((p) => p.id !== item.id)].slice(0, 12);
      try {
        localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage write errors
      }
      return next;
    });
  };

  const handleSelectMode = (nextMode: StudioMode) => {
    setMode(nextMode);
    setError(null);
  };

  const handleSelectSample = (sampleMode: StudioMode, sampleTopic: string) => {
    setMode(sampleMode);
    setTopic(sampleTopic);
    setError(null);
    const sampleResult: IdeaPackage = {
      ...MOCK_RESULTS[sampleMode],
      id: `sample-${sampleMode}-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setResult(sampleResult);
    setSelectedTitleIndex(0);
  };

  const handleGenerate = async () => {
    const trimmed = topic.trim();
    if (!trimmed) return;

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode, topic: trimmed }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.error || "Failed to generate YouTube package.");
      }

      const generated = data as IdeaPackage;
      setResult(generated);
      setSelectedTitleIndex(0);
      saveToHistory(generated);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while contacting Gemini."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-white/60 text-[#2B2D42]">
      <ParticleBackground />

      {/* Decorative YouTube background watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed right-[-4%] top-20 z-0 select-none opacity-20 sm:right-[4%] sm:top-24"
      >
        <svg
          viewBox="0 0 240 168"
          className="h-56 w-auto -rotate-6 drop-shadow-[0_18px_36px_rgba(217,4,41,0.22)] sm:h-72 lg:h-80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient
              id="yt-bg-grad"
              x1="0"
              y1="0"
              x2="240"
              y2="168"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#EF233C" />
              <stop offset="100%" stopColor="#D90429" />
            </linearGradient>
          </defs>
          <rect
            x="4"
            y="4"
            width="232"
            height="160"
            rx="42"
            fill="url(#yt-bg-grad)"
          />
          <path d="M98 52L162 84L98 116V52Z" fill="#EDF2F4" />
        </svg>
      </div>

      <div className="relative z-10">
        <Header
        historyCount={history.length}
        onOpenHistory={() => setIsHistoryOpen(true)}
      />

      <main className="mx-auto max-w-5xl space-y-10 px-4 py-10 sm:px-6 sm:py-12">
        {/* Hero Section matching reference UI */}
        <section className="space-y-6">
          <div className="inline-flex items-center gap-2 border-b border-[#D90429] pb-1">
            <Sparkles className="h-3.5 w-3.5 text-[#D90429]" />
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#D90429]">
              CREATIVE DIRECTION, AUTOMATED
            </span>
          </div>

          <h2 className="max-w-2xl text-4xl font-extrabold leading-[1.08] tracking-tight text-[#2B2D42] sm:text-5xl">
            Make the idea{" "}
            <span className="block text-[#D90429]">
              impossible to scroll past.
            </span>
          </h2>

          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <p className="max-w-lg text-base leading-relaxed text-[#8D99AE] sm:text-lg">
              Shape one sentence into the titles, description, and hashtags your
              next release needs.
            </p>

            <div className="flex items-center gap-3.5 border-b border-[#8D99AE]/25 pb-3">
              <span className="text-3xl font-extrabold tracking-tight text-[#D90429]">
                01
              </span>
              <div className="text-xs leading-snug text-[#8D99AE]">
                One clear idea.
                <br />A complete package.
              </div>
            </div>
          </div>
        </section>

        {/* Step 01 + Topic Input Card */}
        <section className="space-y-6 rounded-3xl border border-[#8D99AE]/25 bg-white p-5 shadow-sm sm:p-7">
          <ModeSwitcher selectedMode={mode} onSelectMode={handleSelectMode} />

          <TopicInput
            mode={mode}
            topic={topic}
            isLoading={isLoading}
            onTopicChange={setTopic}
            onSelectSample={handleSelectSample}
            onGenerate={handleGenerate}
          />
        </section>

        {error && (
          <div className="flex items-start gap-3 rounded-xl border border-[#EF233C]/50 bg-[#EF233C]/10 px-4 py-3 text-sm text-[#2B2D42]">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#D90429]" />
            <div>
              <span className="font-bold text-[#D90429]">
                Generation failed:
              </span>{" "}
              {error}
            </div>
          </div>
        )}

        {/* Output Workspace */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ResultsPanel
              data={result}
              selectedTitleIndex={selectedTitleIndex}
              onSelectTitle={setSelectedTitleIndex}
            />
          </div>
          <div className="lg:col-span-5">
            <YouTubePreview
              data={result}
              selectedTitleIndex={selectedTitleIndex}
            />
          </div>
        </div>
      </main>

      <HistoryDrawer
        isOpen={isHistoryOpen}
        items={history}
        onClose={() => setIsHistoryOpen(false)}
        onSelect={(item) => {
          setMode(item.mode);
          setTopic(item.topic);
          setResult(item);
          setSelectedTitleIndex(0);
          setError(null);
        }}
        onClear={() => {
          setHistory([]);
          try {
            localStorage.removeItem(HISTORY_STORAGE_KEY);
          } catch {
            // Ignore
          }
        }}
      />
      </div>
    </div>
  );
}
