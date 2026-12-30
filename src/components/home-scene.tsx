"use client";

import dynamic from "next/dynamic";

const HomeSceneCanvas = dynamic(
  () => import("@/components/home-scene-canvas").then((mod) => mod.HomeSceneCanvas),
  { ssr: false },
);

export function HomeScene() {
  return (
    <div aria-hidden="true" className="home-scene pointer-events-none fixed inset-0 z-0">
      <HomeSceneCanvas />
      <div className="absolute inset-0 bg-linear-to-b from-background/35 via-background/55 to-background/80" />
    </div>
  );
}
