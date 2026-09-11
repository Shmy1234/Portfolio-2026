'use client';
import {ArrowUpRight} from 'lucide-react';
import {experiences} from '@/data/portfolio';
import {useExhibit} from './atelier/editorial/ExhibitProvider';
import {InkFrame} from './atelier/motion/InkFrame';
import {AtelierArtwork} from './atelier/shared/AtelierArtwork';
import {exhibitAssets} from '@/lib/atelier/assets';
export function ExperienceSection() {
 const {show}=useExhibit();
 return <section id="experience" aria-labelledby="experience-heading" tabIndex={-1} className="studio-section experience-section">
  <div className="studio-container">
   <div className="section-heading-row"><div className="section-index"><span>02 / THE WORKING JOURNAL</span><h2 id="experience-heading">Experience,<br/><em>in layers.</em></h2></div><p>Real teams. Real constraints.<br/>The details that make a product hold together.</p></div>
   <div className="experience-grid">
    {experiences.map((experience,index)=><InkFrame key={experience.id} className={`experience-entry pigment-${experience.art}`}>
      <article className="experience-card">
       <div className="experience-art" aria-hidden="true"><AtelierArtwork asset={exhibitAssets['acrylic-easel'].poster} decorative/>
        <div className="acrylic-ribbon"/><span className="experience-number">0{index+1}</span>
       </div>
       <div className="experience-content"><p className="experience-period">{experience.startDate} — {experience.endDate}</p>
        <h3>{experience.company}</h3><p className="experience-role">{experience.title}</p><p className="experience-product">{experience.product}</p>
        <p className="experience-summary">{experience.headline}</p>
        <p className="experience-first-change">{experience.description[0]}</p>
        <button type="button" className="ink-link" onClick={()=>show({kind:'experience',id:experience.id})} aria-haspopup="dialog">Explore the experience <ArrowUpRight size={17} aria-hidden="true"/></button>
       </div>
      </article>
    </InkFrame>)}
   </div>
  </div>
 </section>;
}
