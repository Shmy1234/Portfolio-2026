"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { supportsWebGL } from "@/lib/motion";

/**
 * The gate in front of the canvas.
 *
 * Three.js is a large dependency and the page must be readable without it, so
 * the field is imported only after the browser proves it can render one. A
 * machine without WebGL never downloads the bundle, and `document.documentElement`
 * keeps the `no-field` class that makes the DOM hero visible instead.
 */
const Field = dynamic(() => import("./Field").then((m) => m.Field), {
  ssr: false,
});

export function FieldMount() {
  const [capable, setCapable] = useState<boolean | null>(null);

  useEffect(() => {
    const ok = supportsWebGL();
    setCapable(ok);
    document.documentElement.classList.toggle("no-field", !ok);
  }, []);

  if (!capable) return null;
  return <Field />;
}
