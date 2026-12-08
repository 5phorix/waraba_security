"use client";

import { useEffect, useState } from "react";

export default function HeroMedia() {
  const videoUrl = process.env.NEXT_PUBLIC_HERO_VIDEO_URL || "/hero/hero_waraba_optimise.mp4";
  const [allowMotion, setAllowMotion] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setAllowMotion(!preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  return (
    <>
      <div className="hero-image" aria-hidden="true" />
      {allowMotion && !videoFailed && (
        <video src={videoUrl} className="hero-video" autoPlay muted loop playsInline aria-hidden="true" onError={() => { console.error("La vidéo d’accueil n’a pas pu être chargée."); setVideoFailed(true); }} />
      )}
      <div className="hero-overlay" aria-hidden="true" />
    </>
  );
}
