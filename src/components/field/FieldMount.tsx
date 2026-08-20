"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { hasHover, supportsWebGL } from "@/lib/motion";

/**
 * Keeps three.js out of the initial bundle.
 *
 * The field is decoration and already refuses to mount without WebGL and a
 * real pointer, so there is no reason for a phone to download a 3D engine to
 * read a portfolio. The chunk is fetched only once we know it will be used.
 */
const Field = dynamic(() => import("./Field").then((m) => m.Field), {
  ssr: false,
});

export function FieldMount() {
  const [eligible, setEligible] = useState(false);

  useEffect(() => {
    setEligible(supportsWebGL() && hasHover());
  }, []);

  if (!eligible) return null;
  return <Field />;
}
