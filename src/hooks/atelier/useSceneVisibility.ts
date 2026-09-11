'use client';
import { useEffect, useRef, useState } from 'react';

/** No polling loop. Scene work pauses on intersection or document visibility changes. */
export function useSceneVisibility() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    let intersects = false;
    const update = () => setVisible(intersects && document.visibilityState === 'visible');
    const observer = new IntersectionObserver(([entry]) => { intersects = entry.isIntersecting; update(); }, { rootMargin: '100px' });
    const node = ref.current;
    if (node) observer.observe(node);
    document.addEventListener('visibilitychange', update);
    return () => { observer.disconnect(); document.removeEventListener('visibilitychange', update); };
  }, []);
  return { ref, visible };
}
