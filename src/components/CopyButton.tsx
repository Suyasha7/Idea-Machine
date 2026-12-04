"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyButtonProps {
  text: string;
  label?: string;
  className?: string;
  variant?: "default" | "primary";
}

export function CopyButton({
  text,
  label = "Copy",
  className = "",
  variant = "default",
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  const baseStyles =
    variant === "primary"
      ? "bg-[#2B2D42] text-white border-[#2B2D42] hover:bg-[#1e2030]"
      : copied
        ? "border-[#D90429] bg-[#D90429]/10 text-[#D90429]"
        : "border-[#8D99AE]/35 bg-[#EDF2F4]/60 text-[#2B2D42] hover:border-[#D90429]/60 hover:bg-[#EDF2F4]";

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-all ${baseStyles} ${className}`}
      aria-label={label}
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-[#D90429]" />
          <span>Copied!</span>
        </>
      ) : (
        <>
          <Copy
            className={`h-3.5 w-3.5 ${
              variant === "primary" ? "text-white/80" : "text-[#8D99AE]"
            }`}
          />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
