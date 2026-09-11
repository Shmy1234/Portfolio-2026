'use client';
import {ArrowUpRight} from 'lucide-react';
import {profile} from '@/data/portfolio';
import profileImage from '@/assets/profile.png';
import {PigmentDivider} from './atelier/motion/InkFrame';
export function HeroSection() {
 return <section id="about" aria-labelledby="about-heading" tabIndex={-1} className="studio-section about-section">
   <PigmentDivider/>
   <div className="studio-container about-layout">
     <div className="section-index"><span>01 / THE PERSON</span><h2 id="about-heading">Curiosity,<br/><em>put to work.</em></h2>
       <div className="about-portrait"><img src={profileImage.src} width={100} height={100} alt="Sahil’s sunset profile image" loading="lazy"/><span>Same curiosity.<br/>Different mediums.</span></div>
     </div>
     <div className="about-note">
       <span className="paper-tape" aria-hidden="true"/>
       {profile.about.map(p=><p key={p.slice(0,40)}>{p}</p>)}
       <dl className="biography-grid"><div><dt>Studying</dt><dd>{profile.degree}<br/>{profile.graduation}</dd></div><div><dt>Based in</dt><dd>{profile.location}<br/>{profile.citizenship}</dd></div></dl>
       <a href={`mailto:${profile.email}`} className="ink-link">Let’s compare notes <ArrowUpRight size={16} aria-hidden="true"/></a>
     </div>
   </div>
   <div className="studio-container skills-strip" aria-label="Selected engineering skills">
     {profile.skillCategories.map(group=><div key={group.category}><h3>{group.category}</h3><p>{group.items.join(' · ')}</p></div>)}
   </div>
 </section>;
}
