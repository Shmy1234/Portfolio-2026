'use client';
import * as Dialog from '@radix-ui/react-dialog';
import {X, ArrowUpRight} from 'lucide-react';
import type {MutableRefObject} from 'react';
import {projects, experiences} from '@/data/portfolio';
import {ModelStage} from '../scene/ModelStage';
import type {Selection} from './ExhibitProvider';
export default function ExhibitDialog({selection,onClose,opener}:{selection:Selection;onClose:()=>void;opener:MutableRefObject<HTMLElement|null>}) {
  const project=selection.kind==='project'?projects.find(p=>p.id===selection.id):undefined;
  const experience=selection.kind==='experience'?experiences.find(e=>e.id===selection.id):undefined;
  const title=project?.title ?? experience?.company ?? 'Inside the sketchbook';
  return <Dialog.Root open onOpenChange={open=>{if(!open)onClose();}}>
    <Dialog.Portal><Dialog.Overlay className="exhibit-overlay"/>
      <Dialog.Content className="exhibit-dialog" onKeyDown={event=>{if(event.key!=="Escape")event.stopPropagation();}} onCloseAutoFocus={event=>{event.preventDefault();opener.current?.focus();}}>
        <Dialog.Close className="exhibit-close" aria-label="Close exhibit"><X size={20} aria-hidden="true"/></Dialog.Close>
        <div className="exhibit-heading"><span className="atelier-kicker">{project?'Selected work / Watercolor':experience?'Working journal / Acrylic':'Creative lab / Graphite'}</span>
          <Dialog.Title>{title}</Dialog.Title>
          <Dialog.Description>{project?.blurb ?? experience?.headline ?? 'A decorative study. Your real drawing stays in the notebook below.'}</Dialog.Description>
        </div>
        <div className="exhibit-body">
          <ModelStage assetId={project?.model ?? (experience?'acrylic-easel':'sketchbook')} />
          <div className="exhibit-copy">
            {project ? <>
              <p className="exhibit-context">{project.ownership}{project.year?` · ${project.year}`:''}</p>
              {project.description.split('\n\n').map(p=><p key={p.slice(0,40)}>{p}</p>)}
              <h3>Engineering notes</h3>
              <ul>{project.highlights?.map(p=><li key={p.slice(0,40)}>{p}</li>)}</ul>
              <div className="exhibit-links"><a href={project.github} target="_blank" rel="noopener noreferrer">View source <ArrowUpRight size={16}/></a>
              {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">Open live project <ArrowUpRight size={16}/></a>}</div>
            </> : experience ? <>
              <p className="exhibit-context">{experience.title} · {experience.startDate}–{experience.endDate}</p>
              <h3>What I worked on</h3>
              <ul>{experience.description.map(p=><li key={p.slice(0,40)}>{p}</li>)}</ul>
              <p className="evidence-note">{experience.teamNote}</p>
              <p className="exhibit-context">{experience.skills?.join(' · ')}</p>
            </> : <><h3>A notebook that actually works.</h3><p>The drawing app uses the existing canvas engine, with import, colors, undo/redo and export. The sculpture is separate from the drawing surface, so its movement cannot change your pointer coordinates.</p><Dialog.Close className="atelier-button">Back to drawing</Dialog.Close></>}
          </div>
        </div>
      </Dialog.Content>
    </Dialog.Portal>
  </Dialog.Root>;
}
