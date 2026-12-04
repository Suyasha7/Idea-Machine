"use client";

import { AlertTriangle, CheckCircle2, FileText, Hash, Type } from "lucide-react";
import { CopyButton } from "@/components/CopyButton";
import { IdeaPackage } from "@/types/idea";

interface ResultsPanelProps {
  data: IdeaPackage;
  selectedTitleIndex: number;
  onSelectTitle: (index: number) => void;
}

export function ResultsPanel({
  data,
  selectedTitleIndex,
  onSelectTitle,
}: ResultsPanelProps) {
  const hashtagsString = data.hashtags.join(" ");

  return (
    <div className="space-y-4">
      {/* 1. YouTube Titles */}
      <section className="rounded-2xl border border-[#8D99AE]/25 bg-white p-5 shadow-xs">
        <div className="mb-3.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Type className="h-4 w-4 text-[#D90429]" />
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#2B2D42]">
              YouTube Titles
            </h2>
          </div>
          <span className="text-xs text-[#8D99AE]">
            Click a title to preview on YouTube
          </span>
        </div>

        <div className="space-y-2.5">
          {data.titles.map((item, idx) => {
            const isSelected = idx === selectedTitleIndex;
            const charCount = item.text.length;
            const isTooLong = charCount > 60;

            return (
              <div
                key={`${item.text}-${idx}`}
                onClick={() => onSelectTitle(idx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelectTitle(idx);
                  }
                }}
                className={`flex cursor-pointer flex-col justify-between gap-2.5 rounded-xl border p-3.5 transition sm:flex-row sm:items-center ${
                  isSelected
                    ? "border-[#D90429] bg-[#EF233C]/5"
                    : "border-[#8D99AE]/25 bg-[#EDF2F4]/35 hover:border-[#8D99AE]/60"
                }`}
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-[#EDF2F4] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#2B2D42]">
                      {item.angle}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-semibold ${
                        isTooLong
                          ? "bg-[#D90429]/10 text-[#D90429]"
                          : "bg-[#EDF2F4] text-[#8D99AE]"
                      }`}
                    >
                      {isTooLong ? (
                        <AlertTriangle className="h-3 w-3 text-[#D90429]" />
                      ) : (
                        <CheckCircle2 className="h-3 w-3 text-[#8D99AE]" />
                      )}
                      {charCount}/60 chars
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-[#2B2D42] sm:text-base">
                    {item.text}
                  </p>
                </div>

                <div
                  className="shrink-0 self-end sm:self-center"
                  onClick={(e) => e.stopPropagation()}
                >
                  <CopyButton text={item.text} label="Copy" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 2. Description */}
      <section className="rounded-2xl border border-[#8D99AE]/25 bg-white p-5 shadow-xs">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className="h-4 w-4 text-[#D90429]" />
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#2B2D42]">
              YouTube Description
            </h2>
          </div>
          <CopyButton text={data.description} label="Copy Description" />
        </div>
        <pre className="whitespace-pre-wrap rounded-xl border border-[#8D99AE]/20 bg-[#EDF2F4]/40 p-4 font-sans text-sm leading-relaxed text-[#2B2D42]">
          {data.description}
        </pre>
      </section>

      {/* 3. Hashtags */}
      <section className="rounded-2xl border border-[#8D99AE]/25 bg-white p-5 shadow-xs">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Hash className="h-4 w-4 text-[#D90429]" />
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#2B2D42]">
              Hashtags
            </h2>
          </div>
          <CopyButton text={hashtagsString} label="Copy Hashtags" />
        </div>
        <div className="flex flex-wrap gap-2">
          {data.hashtags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-[#8D99AE]/30 bg-[#EDF2F4]/60 px-3 py-1 text-xs font-semibold text-[#2B2D42]"
            >
              {tag}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
