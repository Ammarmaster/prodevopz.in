"use client";

import dynamic from "next/dynamic";

// Client-only wrapper so three.js never runs during server rendering.
const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 grid place-items-center">
      <div className="w-56 h-56 rounded-full bg-[radial-gradient(circle,rgba(255,107,0,0.25),transparent_70%)] animate-pulse" />
    </div>
  ),
});

export default function HeroCanvas() {
  return <HeroScene />;
}
