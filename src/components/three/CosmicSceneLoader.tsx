"use client";

import dynamic from "next/dynamic";

const CosmicScene3D = dynamic(() => import("./CosmicScene3D"), {
  ssr: false,
});

export default function CosmicSceneLoader() {
  return (
    <>
      <div
        aria-hidden="true"
        className="cosmic-fallback-bg pointer-events-none fixed inset-0 -z-20"
      />
      <CosmicScene3D />
    </>
  );
}
