import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Instagram } from "lucide-react";

const NOTIFICATIONS = [
  {
    id: "instagram",
    icon: "instagram",
    title: "Siga a EZ1 FM!",
    message: "Nos siga no Instagram",
    handle: "@ez1fm",
    color: "from-pink-500 to-orange-400",
    link: "https://instagram.com/ez1fm"
  },
  {
    id: "tiktok",
    icon: "tiktok",
    title: "Siga a EZ1 FM!",
    message: "Nos siga no TikTok",
    handle: "@ez1fm",
    color: "from-black to-pink-500",
    link: "https://tiktok.com/@ez1fm"
  }
];

export default function SocialNotification() {
  const [current, setCurrent] = useState(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    // Show first after 5 seconds, then every 15 minutes
    const showNotif = () => {
      setCurrent(NOTIFICATIONS[index % NOTIFICATIONS.length]);
      setIndex(i => i + 1);
    };

    const firstTimeout = setTimeout(showNotif, 5000);
    const interval = setInterval(showNotif, 15 * 60 * 1000);

    return () => {
      clearTimeout(firstTimeout);
      clearInterval(interval);
    };
  }, []);

  // Auto-dismiss after 10 seconds
  useEffect(() => {
    if (!current) return;
    const t = setTimeout(() => setCurrent(null), 10000);
    return () => clearTimeout(t);
  }, [current]);

  return (
    <AnimatePresence>
      {current && (
        <motion.div
          initial={{ opacity: 0, x: 80, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 80, scale: 0.95 }}
          transition={{ type: "spring", damping: 20, stiffness: 200 }}
          className="absolute top-4 md:top-6 right-4 md:right-6 z-30 w-64"
        >
          <div className="bg-black/80 backdrop-blur-xl rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/10">
            {/* Top gradient bar */}
            <div className={`h-1 w-full bg-gradient-to-r ${current.color}`} />

            <div className="p-4">
              <div className="flex items-start justify-between gap-3">
                {/* Icon */}
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${current.color} flex items-center justify-center flex-shrink-0`}>
                  {current.icon === "instagram" ? (
                    <Instagram className="w-5 h-5 text-white" />
                  ) : (
                    <TikTokIcon />
                  )}
                </div>

                {/* Text */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-white leading-tight">{current.title}</p>
                  <p className="text-xs text-white/60 mt-0.5">{current.message}</p>
                  <a
                    href={current.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-block mt-2 text-xs font-bold bg-gradient-to-r ${current.color} bg-clip-text text-transparent hover:opacity-80 transition-opacity`}
                  >
                    {current.handle}
                  </a>
                </div>

                {/* Close */}
                <button
                  onClick={() => setCurrent(null)}
                  className="text-white/40 hover:text-white transition-colors flex-shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* CTA Button */}
              <a
                href={current.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-3 flex items-center justify-center gap-2 w-full py-2 rounded-xl bg-gradient-to-r ${current.color} text-white text-xs font-bold hover:opacity-90 transition-opacity`}
              >
                {current.icon === "instagram" ? (
                  <Instagram className="w-3.5 h-3.5" />
                ) : (
                  <TikTokIcon small />
                )}
                Seguir agora
              </a>
            </div>

            {/* Timer bar */}
            <motion.div
              initial={{ scaleX: 1 }}
              animate={{ scaleX: 0 }}
              transition={{ duration: 10, ease: "linear" }}
              style={{ transformOrigin: "left" }}
              className={`h-0.5 w-full bg-gradient-to-r ${current.color} opacity-60`}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function TikTokIcon({ small }) {
  const size = small ? "w-3.5 h-3.5" : "w-5 h-5";
  return (
    <svg className={size} viewBox="0 0 24 24" fill="white">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.28 6.28 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.77a4.85 4.85 0 01-1.01-.08z"/>
    </svg>
  );
}