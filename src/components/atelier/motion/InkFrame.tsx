'use client';
import { useRef, type ReactNode } from 'react';
import { motion, useMotionValue, useSpring, useScroll, useTransform, useInView } from 'framer-motion';
import { useEffects } from '@/contexts/EffectsContext';

/** Pointer work uses MotionValues, not React renders. Do not wrap the drawing plane. */
export function InkFrame({children, className = ''}: {children: ReactNode; className?: string}) {
  const {reduceEffects} = useEffects();
  const element=useRef<HTMLDivElement>(null);
  const entered=useInView(element,{once:true,margin:"0px 0px -25px 0px"});
  const x = useMotionValue(0), y = useMotionValue(0);
  const rotateX = useSpring(x, {stiffness:160,damping:24});
  const rotateY = useSpring(y, {stiffness:160,damping:24});
  return <div ref={element} className={`ink-perspective ${className}`} data-ink-entered={reduceEffects || entered}>
    <motion.div className="ink-frame" data-interactive-frame
      style={reduceEffects ? undefined : {rotateX, rotateY, transformPerspective:1000}}
      onPointerMove={event => {
        if (reduceEffects || event.pointerType !== 'mouse' || !matchMedia('(hover: hover)').matches) return;
        const r=event.currentTarget.getBoundingClientRect();
        x.set((.5-(event.clientY-r.top)/r.height)*7);
        y.set(((event.clientX-r.left)/r.width-.5)*9);
      }}
      onPointerLeave={() => {x.set(0); y.set(0);}}
      onFocusCapture={() => {x.set(0); y.set(0);}}
    ><svg className="frame-trace" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><rect x=".4" y=".4" width="99.2" height="99.2" pathLength="1"/></svg>{children}</motion.div>
  </div>;
}

/** A real section-scoped acrylic/ink drawing, never a full-page particle overlay. */
export function PigmentDivider({label = 'From thought to something tangible'}:{label?: string}) {
  const target=useRef<HTMLDivElement>(null);
  const {reduceEffects}=useEffects();
  const {scrollYProgress}=useScroll({target,offset:['start .92','end .3']});
  const pathLength=useTransform(scrollYProgress,[0,1],[.08,1]);
  return <div ref={target} className="pigment-divider" aria-hidden="true">
    <svg viewBox="0 0 1200 100" preserveAspectRatio="none">
      <motion.path d="M-20 62 C180 -12 350 122 590 44 S960 99 1220 29" fill="none" stroke="currentColor" strokeWidth="22" strokeLinecap="round" style={reduceEffects ? undefined : {pathLength}} />
      <motion.path className="pigment-ink" d="M-20 44 C180 -5 340 99 590 33 S960 80 1220 16" fill="none" stroke="currentColor" strokeWidth="1.4" style={reduceEffects ? undefined : {pathLength}} />
    </svg>
    <span>{label}</span>
  </div>;
}
