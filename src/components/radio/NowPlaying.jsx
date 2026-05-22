import React from "react";
import { motion } from "framer-motion";

export default function NowPlaying({ song }) {
  if (!song) return null;

  return (
    <div className="absolute bottom-[160px] md:bottom-[180px] left-4 right-4 md:left-6 md:right-6 z-20 flex items-end gap-4">
      <motion.img
        key={song.art}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        src={song.art}
        alt={song.title}
        className="w-16 h-16 md:w-20 md:h-20 rounded-xl object-cover shadow-2xl ring-1 ring-white/10 flex-shrink-0"
      />
      <div className="min-w-0 flex-1">
        <motion.h2
          key={song.title}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-lg md:text-2xl font-bold text-white drop-shadow-lg leading-tight truncate"
        >
          {song.title}
        </motion.h2>
        <motion.p
          key={song.artist}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="text-sm text-white/70 font-medium drop-shadow truncate"
        >
          {song.artist}
        </motion.p>
      </div>
    </div>
  );
}