"use client";

import { History } from "lucide-react";

interface HeaderProps {
  historyCount: number;
  onOpenHistory: () => void;
}

export function Header({ historyCount, onOpenHistory }: HeaderProps) {
  return (
    <header className="border-b border-[#8D99AE]/20 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
        <div className="flex items-center gap-3.5">
          {/* Offset layered M logo matching design */}
          <div className="relative flex h-10 w-10 items-center justify-center">
            <div className="absolute -bottom-1 -right-1 h-9 w-9 rounded-xl bg-[#EF233C]" />
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-[#2B2D42] text-base font-bold text-white shadow-sm">
              M
            </div>
          </div>

          <div>
            <div className="text-[11px] font-bold uppercase tracking-widest text-[#D90429]">
              THE MOON DEVS
            </div>
            <h1 className="text-lg font-bold tracking-tight text-[#2B2D42] sm:text-xl">
              Idea Machine
            </h1>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenHistory}
          className="inline-flex items-center gap-2 rounded-full border border-[#8D99AE]/30 bg-white px-4 py-2 text-sm font-medium text-[#2B2D42] shadow-xs transition hover:border-[#2B2D42]/40 hover:bg-[#EDF2F4]/60"
        >
          <History className="h-4 w-4 text-[#2B2D42]" />
          <span>History</span>
          <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#D90429] px-1.5 text-[11px] font-bold text-white">
            {historyCount}
          </span>
        </button>
      </div>
    </header>
  );
}
