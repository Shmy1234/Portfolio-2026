'use client';
import {useRef} from 'react';
import {useScroll} from 'framer-motion';
import {ArrowDown,ArrowUpRight,Download} from 'lucide-react';
import {profile} from '@/data/portfolio';
import {AtelierScene} from './atelier/scene/AtelierScene';
export interface ScrollRevealIntroProps {onScrollComplete?:()=>void;}
export function ScrollRevealIntro({onScrollComplete}:ScrollRevealIntroProps) {
  const ref=useRef<HTMLElement>(null);
  const {scrollYProgress}=useScroll({target:ref,offset:['start start','end start']});
  return <section ref={ref} id="intro" aria-labelledby="intro-heading" tabIndex={-1} className="atelier-intro studio-hero">
    <div className="studio-hero-grid">
      <div className="studio-hero-copy">
        <span className="hero-edition">ENGINEERING / WITH A LITTLE IMAGINATION</span>
        <p className="hero-greeting">Hello, I’m</p>
        <h1 id="intro-heading">{profile.name}</h1>
        <p className="hero-position">{profile.tagline}</p>
        <p className="hero-note">{profile.intro}</p>
        <div className="hero-actions">
          <a href="#projects" className="atelier-button atelier-button-primary">Explore my work <ArrowUpRight size={18} aria-hidden="true"/></a>
          <a href={profile.resume} className="atelier-button" download><Download size={17} aria-hidden="true"/> Résumé</a>
        </div>
        <div className="hero-location"><span className="ink-dot" aria-hidden="true"/>{profile.location} <span aria-hidden="true">/</span> University of Toronto</div>
      </div>
      <AtelierScene className="hero-sculpture" progress={scrollYProgress}/>
    </div>
    <div className="hero-bottom"><a href="#about" onClick={onScrollComplete}>Scroll to turn the page <ArrowDown size={15} aria-hidden="true"/></a><span>A studio for ideas that become software.</span></div>
  </section>;
}
