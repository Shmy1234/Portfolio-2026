'use client';
import {ArrowUpRight, Github} from 'lucide-react';
import {projects} from '@/data/portfolio';
import {exhibitAssets} from '@/lib/atelier/assets';
import {useExhibit} from './atelier/editorial/ExhibitProvider';
import {InkFrame,PigmentDivider} from './atelier/motion/InkFrame';
import {AtelierArtwork} from './atelier/shared/AtelierArtwork';
export function ProjectsSection() {
 const {show}=useExhibit();
 return <section id="projects" aria-labelledby="projects-heading" tabIndex={-1} className="studio-section projects-section">
  <PigmentDivider label="A few ideas, made tangible"/>
  <div className="studio-container">
   <div className="section-heading-row"><div className="section-index"><span>03 / SELECTED WORK</span><h2 id="projects-heading">Built with purpose.<br/><em>Made to explore.</em></h2></div><p>From evidence-backed research<br/>to models, algorithms and small adventures.</p></div>
   <div className="project-gallery">
    {projects.map((project,index)=><InkFrame key={project.id} className={`project-entry ${index<2?'project-featured':''}`}>
      <article className="project-card">
        <button className="project-art-button" type="button" onClick={()=>show({kind:'project',id:project.id})} aria-label={`Explore ${project.title} in 3D`} aria-haspopup="dialog">
          <AtelierArtwork asset={exhibitAssets[project.model].poster} decorative/>
          <span className="project-art-contour" aria-hidden="true"/>
          <span className="project-art-label"><span>OPEN THE ILLUSTRATION</span><ArrowUpRight size={21} aria-hidden="true"/></span>
          <span className="project-art-number" aria-hidden="true">{String(index+1).padStart(2,'0')}</span>
        </button>
        <div className="project-copy"><p className="project-context">{project.ownership}{project.year?` / ${project.year}`:''}</p>
          <h3>{project.title}</h3><p className="project-blurb">{project.blurb}</p>
          {index<2 && <p className="project-description">{project.description.split('\n\n')[0]}</p>}
          {project.metrics && project.metrics.length>0 && <div className="project-metrics">{project.metrics.map(m=><div key={m.label}><strong>{m.value}</strong><span>{m.label}</span></div>)}</div>}
          <p className="project-tags">{project.tags.join(' / ')}</p>
          <div className="project-links"><button type="button" onClick={()=>show({kind:'project',id:project.id})} aria-haspopup="dialog">Explore the build <ArrowUpRight size={16} aria-hidden="true"/></button>
            <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} source on GitHub`}><Github size={16} aria-hidden="true"/> Source</a>
            {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">Live demo <ArrowUpRight size={16} aria-hidden="true"/></a>}
          </div>
        </div>
      </article>
    </InkFrame>)}
   </div>
  </div>
 </section>;
}
