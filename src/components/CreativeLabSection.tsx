import {PaintCanvas} from './PaintCanvas';
import {NotebookDecoration} from './atelier/editorial/NotebookDecoration';
export function CreativeLabSection() {
 return <section id="notebook" aria-labelledby="notebook-heading" tabIndex={-1} className="studio-section lab-section" data-notebook-plane>
  <div className="studio-container">
   <div className="section-heading-row"><div className="section-index"><span>04 / YOUR TURN</span><h2 id="notebook-heading">Leave an idea<br/><em>on the page.</em></h2></div><p>This notebook actually works.<br/>Draw, import an image, undo, and save your work.</p></div>
   <div className="notebook-shell">
    <NotebookDecoration/>
    <div className="notebook-drawing"><PaintCanvas /></div>
   </div>
   <p className="notebook-footnote">A little room to experiment. Drawings stay in this browser session unless you export them.</p>
  </div>
 </section>;
}
