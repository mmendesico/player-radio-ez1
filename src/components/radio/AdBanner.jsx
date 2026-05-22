import React, { useEffect, useRef } from "react";

export default function AdBanner() {
  const adRef = useRef(null);

  useEffect(() => {
    if (!document.querySelector('script[src*="adsbygoogle"]')) {
      const script = document.createElement("script");
      script.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js";
      script.async = true;
      script.crossOrigin = "anonymous";
      document.head.appendChild(script);
    }

    try {
      if (window.adsbygoogle) {
        window.adsbygoogle.push({});
      }
    } catch {
      // Ad blockers can block Google Ads setup; the placeholder remains visible.
    }
  }, []);

  return (
    <div className="absolute bottom-[240px] md:bottom-[260px] left-1/2 -translate-x-1/2 z-20 w-full px-4" style={{ maxWidth: "min(728px, 100%)" }}>
      <div className="bg-black/40 backdrop-blur-sm rounded-lg overflow-hidden flex items-center justify-center" style={{ height: 90 }}>
        <ins
          ref={adRef}
          className="adsbygoogle"
          style={{ display: "block", width: "100%", height: 90 }}
          data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
          data-ad-slot="XXXXXXXXXX"
          data-ad-format="horizontal"
          data-full-width-responsive="true"
        />
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <p className="text-white/20 text-sm font-medium">Espaço Publicitário</p>
        </div>
      </div>
    </div>
  );
}
