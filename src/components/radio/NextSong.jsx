import React from "react";

export default function NextSong({ song }) {
  if (!song) return null;

  return (
    <div className="absolute bottom-[130px] md:bottom-[148px] left-4 right-4 md:left-6 md:right-6 z-20 flex items-center justify-end gap-3">
      <div className="text-right min-w-0">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-white/50">
          Próxima Música
        </p>
        <p className="text-xs md:text-sm font-bold text-white drop-shadow leading-tight truncate max-w-[160px] md:max-w-xs">
          {song.title}
        </p>
        <p className="text-[10px] text-white/60 truncate max-w-[160px] md:max-w-xs">{song.artist}</p>
      </div>
      <img
        src={song.art}
        alt={song.title}
        className="w-10 h-10 md:w-12 md:h-12 rounded-lg object-cover shadow-lg ring-1 ring-white/10 flex-shrink-0"
      />
    </div>
  );
}
