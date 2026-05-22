import React, { useState } from "react";
import { Play, Pause, Volume2, VolumeX, ThumbsUp, ThumbsDown, Heart } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { motion } from "framer-motion";

export default function RadioControls({ isPlaying, onTogglePlay, volume, onVolumeChange }) {
  const [liked, setLiked] = useState(false);
  const [showVolume, setShowVolume] = useState(false);

  return (
    <div className="absolute bottom-4 md:bottom-6 left-1/2 -translate-x-1/2 z-20">
      <div className="flex items-center gap-3 md:gap-5">
        {/* Volume */}
        <div className="relative flex items-center">
          <button
            onClick={() => setShowVolume(!showVolume)}
            aria-label={showVolume ? "Ocultar volume" : "Mostrar volume"}
            className="p-2 text-white/60 hover:text-white transition-colors"
          >
            {volume === 0 ? (
              <VolumeX className="w-5 h-5" />
            ) : (
              <Volume2 className="w-5 h-5" />
            )}
          </button>
          {showVolume && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 bg-black/80 backdrop-blur-xl rounded-xl p-3 h-32 flex items-center"
            >
              <Slider
                orientation="vertical"
                value={[volume * 100]}
                max={100}
                step={1}
                onValueChange={([v]) => onVolumeChange(v / 100)}
                className="h-full"
              />
            </motion.div>
          )}
        </div>

        {/* Thumbs Up */}
        <button aria-label="Curtir música" className="p-2 text-white/60 hover:text-white transition-colors">
          <ThumbsUp className="w-5 h-5" />
        </button>

        {/* Play/Pause */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={onTogglePlay}
          aria-label={isPlaying ? "Pausar rádio" : "Tocar rádio"}
          className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-white flex items-center justify-center shadow-2xl hover:scale-105 transition-transform"
        >
          {isPlaying ? (
            <Pause className="w-6 h-6 md:w-7 md:h-7 text-black fill-black" />
          ) : (
            <Play className="w-6 h-6 md:w-7 md:h-7 text-black fill-black ml-0.5" />
          )}
        </motion.button>

        {/* Thumbs Down */}
        <button aria-label="Não curtir música" className="p-2 text-white/60 hover:text-white transition-colors">
          <ThumbsDown className="w-5 h-5" />
        </button>

        {/* Heart */}
        <button
          onClick={() => setLiked(!liked)}
          aria-label={liked ? "Remover dos favoritos" : "Adicionar aos favoritos"}
          className={`p-2 transition-colors ${liked ? "text-primary" : "text-white/60 hover:text-white"}`}
        >
          <Heart className={`w-5 h-5 ${liked ? "fill-primary" : ""}`} />
        </button>
      </div>
    </div>
  );
}
