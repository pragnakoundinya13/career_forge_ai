"use client";

import { useState } from "react";
import { Bookmark, Check } from "lucide-react";
import { cn } from "@/lib/utils";

export function SaveButton({ label }: { label: string }) {
  const [saved, setSaved] = useState(false);
  const [showToast, setShowToast] = useState(false);

  function handleClick() {
    setSaved((prev) => {
      const nextState = !prev;
      setShowToast(true);
      setTimeout(() => setShowToast(false), 2500);
      return nextState;
    });
  }

  return (
    <div className="relative inline-flex items-center">
      <button
        type="button"
        aria-pressed={saved}
        aria-label={saved ? `Remove ${label} from saved matches` : `Save ${label}`}
        onClick={handleClick}
        className={cn(
          "shrink-0 rounded-lg p-2 transition-all duration-200",
          saved
            ? "bg-primary/10 text-primary border border-primary/30"
            : "text-on-surface-variant hover:bg-surface-container-high hover:text-primary"
        )}
      >
        <Bookmark className={cn("size-5 transition-transform active:scale-125", saved && "fill-current")} aria-hidden="true" />
      </button>

      {showToast && (
        <div className="absolute right-0 top-10 z-30 flex items-center gap-1.5 rounded-lg border border-outline-variant bg-surface-bright px-3 py-1.5 text-label-sm text-on-surface shadow-md animate-in fade-in zoom-in-95 whitespace-nowrap">
          <Check className="size-3.5 text-primary" />
          {saved ? "Match saved to bookmarks" : "Match removed"}
        </div>
      )}
    </div>
  );
}
