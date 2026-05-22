import React from "react";

export default function ProgressBar({ elapsed, duration }) {
  const progress = duration > 0 ? (elapsed / duration) * 100 : 0;

  return (
    <div className="absolute bottom-[100px] md:bottom-[112px] left-4 right-4 md:left-6 md:right-6 z-20 flex items-center gap-3">
      <span className="text-[10px] text-white/40 tabular-nums w-8">
        {formatTime(elapsed)}
      </span>
      <div className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden">
        <div
          className="h-full bg-white/60 rounded-full transition-all duration-1000 ease-linear"
          style={{ width: `${Math.min(progress, 100)}%` }}
        />
      </div>
      <span className="text-[10px] text-white/40 tabular-nums w-8 text-right">
        {formatTime(duration)}
      </span>
    </div>
  );
}

function formatTime(seconds) {
  if (!seconds || seconds < 0) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}