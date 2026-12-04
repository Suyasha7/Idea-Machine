"use client";

import { Clock, Trash2, X } from "lucide-react";
import { IdeaPackage } from "@/types/idea";

interface HistoryDrawerProps {
  isOpen: boolean;
  items: IdeaPackage[];
  onClose: () => void;
  onSelect: (item: IdeaPackage) => void;
  onClear: () => void;
}

export function HistoryDrawer({
  isOpen,
  items,
  onClose,
  onSelect,
  onClear,
}: HistoryDrawerProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#2B2D42]/40 backdrop-blur-xs">
      <div className="flex h-full w-full max-w-md flex-col border-l border-[#8D99AE]/25 bg-white p-5 shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#8D99AE]/20 pb-4">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-[#D90429]" />
            <h2 className="text-base font-bold text-[#2B2D42]">
              Recent Generations
            </h2>
          </div>
          <div className="flex items-center gap-2">
            {items.length > 0 && (
              <button
                type="button"
                onClick={onClear}
                className="inline-flex items-center gap-1 rounded-lg border border-[#8D99AE]/30 px-2.5 py-1 text-xs font-medium text-[#8D99AE] hover:border-[#D90429] hover:text-[#D90429]"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Clear
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1 text-[#8D99AE] hover:bg-[#EDF2F4] hover:text-[#2B2D42]"
              aria-label="Close history"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="mt-4 flex-1 space-y-3 overflow-y-auto pr-1">
          {items.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[#8D99AE]/35 p-6 text-center text-sm text-[#8D99AE]">
              No saved generations yet. Generate a YouTube package and it will appear here automatically.
            </div>
          ) : (
            items.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelect(item);
                  onClose();
                }}
                className="w-full rounded-xl border border-[#8D99AE]/25 bg-[#EDF2F4]/40 p-3.5 text-left transition hover:border-[#D90429]"
              >
                <div className="mb-1 flex items-center justify-between">
                  <span className="rounded bg-[#EF233C]/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#D90429]">
                    {item.mode}
                  </span>
                  <span className="text-[11px] text-[#8D99AE]">
                    {new Date(item.createdAt).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
                <p className="line-clamp-1 text-sm font-bold text-[#2B2D42]">
                  {item.titles[0]?.text ?? item.topic}
                </p>
                <p className="mt-1 line-clamp-2 text-xs text-[#8D99AE]">
                  {item.topic}
                </p>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
