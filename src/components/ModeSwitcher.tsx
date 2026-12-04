"use client";

import { Check, ChevronRight, Clapperboard, Film, Music2 } from "lucide-react";
import { STUDIO_MODES } from "@/lib/mockData";
import { StudioMode } from "@/types/idea";

interface ModeSwitcherProps {
  selectedMode: StudioMode;
  onSelectMode: (mode: StudioMode) => void;
}

const MODE_ICONS: Record<StudioMode, React.ReactNode> = {
  film: <Film className="h-5 w-5" />,
  music: <Music2 className="h-5 w-5" />,
  bts: <Clapperboard className="h-5 w-5" />,
};

export function ModeSwitcher({
  selectedMode,
  onSelectMode,
}: ModeSwitcherProps) {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-widest text-[#D90429]">
            STEP 01
          </div>
          <h2 className="mt-0.5 text-xl font-bold tracking-tight text-[#2B2D42] sm:text-2xl">
            Choose your studio mode
          </h2>
        </div>

        <div className="inline-flex items-center gap-2 rounded-full border border-[#8D99AE]/25 bg-[#EDF2F4]/60 px-3 py-1.5">
          <span className="h-2 w-2 rounded-full bg-[#EF233C]" />
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#8D99AE]">
            READY TO CREATE
          </span>
        </div>
      </div>

      <div className="space-y-3">
        {STUDIO_MODES.map((mode) => {
          const isActive = selectedMode === mode.id;
          return (
            <button
              key={mode.id}
              type="button"
              onClick={() => onSelectMode(mode.id)}
              className={`flex w-full items-center justify-between gap-4 rounded-2xl border p-4 text-left transition-all ${
                isActive
                  ? "border-[#D90429] bg-white shadow-xs"
                  : "border-[#8D99AE]/25 bg-white hover:border-[#8D99AE]/60 hover:bg-[#EDF2F4]/30"
              }`}
            >
              <div className="flex items-center gap-4">
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                    isActive
                      ? "bg-[#EDF2F4] text-[#2B2D42]"
                      : "bg-[#EDF2F4]/80 text-[#2B2D42]"
                  }`}
                >
                  {MODE_ICONS[mode.id]}
                </div>
                <div>
                  <div className="text-sm font-bold text-[#2B2D42] sm:text-base">
                    {mode.label}
                  </div>
                  <div className="mt-0.5 text-xs text-[#8D99AE] sm:text-sm">
                    {mode.subtitle}
                  </div>
                </div>
              </div>

              <div className="shrink-0">
                {isActive ? (
                  <Check className="h-4 w-4 text-[#D90429]" />
                ) : (
                  <ChevronRight className="h-4 w-4 text-[#8D99AE]" />
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
