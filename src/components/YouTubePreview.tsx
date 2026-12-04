"use client";

import { Play, Tv } from "lucide-react";
import { CopyButton } from "@/components/CopyButton";
import { STUDIO_MODES } from "@/lib/mockData";
import { IdeaPackage } from "@/types/idea";

interface YouTubePreviewProps {
  data: IdeaPackage;
  selectedTitleIndex: number;
}

export function YouTubePreview({
  data,
  selectedTitleIndex,
}: YouTubePreviewProps) {
  const activeTitle =
    data.titles[selectedTitleIndex]?.text ?? data.titles[0]?.text ?? "";
  const activeModeLabel =
    STUDIO_MODES.find((m) => m.id === data.mode)?.label ?? "AI Release";

  const isTruncated = activeTitle.length > 60;
  const previewTitle = isTruncated
    ? `${activeTitle.slice(0, 57)}...`
    : activeTitle;

  const firstLines = data.description
    .split("\n")
    .filter((line) => line.trim().length > 0)
    .slice(0, 2)
    .join(" ");

  const fullPackageText = `TITLE:\n${activeTitle}\n\nDESCRIPTION:\n${data.description}\n\nHASHTAGS:\n${data.hashtags.join(" ")}`;

  return (
    <aside className="lg:sticky lg:top-6">
      <div className="rounded-2xl border border-[#8D99AE]/25 bg-white p-5 shadow-xs">
        <div className="mb-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Tv className="h-4 w-4 text-[#D90429]" />
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#2B2D42]">
              Live YouTube Preview
            </h2>
          </div>
          <span className="rounded-full bg-[#EDF2F4] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#8D99AE]">
            Feed Card
          </span>
        </div>

        {/* Clean 16:9 YouTube Player Frame */}
        <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#2B2D42] via-[#232538] to-[#D90429]/80 p-4">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(239,35,60,0.3),transparent_60%)]" />

          <div className="relative flex h-full flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="rounded-md bg-white/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-xs">
                {activeModeLabel}
              </span>
              <span className="rounded bg-black/50 px-1.5 py-0.5 text-[11px] font-semibold text-white">
                HD
              </span>
            </div>

            <div className="my-auto flex items-center justify-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EF233C] shadow-lg shadow-[#D90429]/40">
                <Play className="ml-0.5 h-5 w-5 fill-white text-white" />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-[11px] font-medium text-white/80">
                The Moon Devs
              </span>
              <span className="rounded bg-black/75 px-1.5 py-0.5 text-[11px] font-semibold text-white">
                02:14
              </span>
            </div>
          </div>
        </div>

        {/* Video Metadata Row */}
        <div className="mt-4 flex gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#2B2D42] text-xs font-bold text-white">
            MD
          </div>
          <div className="min-w-0 flex-1 space-y-1">
            <h3 className="text-sm font-bold leading-snug text-[#2B2D42] sm:text-base">
              {previewTitle}
            </h3>
            {isTruncated && (
              <p className="text-[11px] font-semibold text-[#D90429]">
                Note: Title exceeds 60 chars and may truncate on mobile feeds.
              </p>
            )}
            <p className="text-xs text-[#8D99AE]">
              The Moon Devs • Just now • AI Film &amp; Music
            </p>
            <p className="line-clamp-2 pt-1 text-xs leading-relaxed text-[#8D99AE]">
              {firstLines}
            </p>
            <p className="pt-1 text-xs font-semibold text-[#D90429]">
              {data.hashtags.slice(0, 3).join(" ")}
            </p>
          </div>
        </div>

        {/* Copy Full Package */}
        <div className="mt-5 border-t border-[#8D99AE]/20 pt-4">
          <CopyButton
            text={fullPackageText}
            label="Copy Full YouTube Package"
            variant="primary"
            className="w-full justify-center py-2.5 text-sm"
          />
        </div>
      </div>
    </aside>
  );
}
