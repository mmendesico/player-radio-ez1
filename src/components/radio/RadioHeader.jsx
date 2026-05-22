import React from "react";
import { motion } from "framer-motion";

const LOGO_URL = "/assets/ez1-logo.png";

export default function RadioHeader({ stationName }) {
  return (
    <div className="absolute top-0 left-0 right-0 z-20 flex items-start justify-center p-4 md:p-8">
      <div className="flex items-center gap-4">
        <motion.img
          src={LOGO_URL}
          alt="EZ1 FM"
          animate={{
            scale: [1, 1.08, 1],
            filter: [
              "drop-shadow(0 0 6px rgba(255,80,80,0.5))",
              "drop-shadow(0 0 18px rgba(255,120,0,0.9))",
              "drop-shadow(0 0 6px rgba(255,80,80,0.5))"
            ]
          }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-20 h-20 md:w-24 md:h-24 object-contain"
        />
        <div>
          <p className="text-xs md:text-sm font-semibold uppercase tracking-widest text-white/60">
            Você está ouvindo
          </p>
          <p className="text-xl md:text-2xl font-bold text-white drop-shadow">
            {stationName}
          </p>
        </div>
      </div>
    </div>
  );
}
