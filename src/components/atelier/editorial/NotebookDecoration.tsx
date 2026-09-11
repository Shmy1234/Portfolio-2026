'use client';
import {useRef} from 'react';
import {motion,useScroll,useTransform} from 'framer-motion';
import {useEffects} from '@/contexts/EffectsContext';
import {useExhibit} from './ExhibitProvider';
import {Box} from 'lucide-react';
/** Decorative sibling: the real drawing plane and its ancestors never transform. */
export function NotebookDecoration() {
 const target=useRef<HTMLDivElement>(null);
 const {reduceEffects}=useEffects();
 const {show}=useExhibit();
 const {scrollYProgress}=useScroll({target,offset:['start end','start .5']});
 const rotation=useTransform(scrollYProgress,[0,1],[-20,0]);
 return <div className="notebook-decoration" ref={target}>
  <motion.div aria-hidden="true" className="notebook-cover-edge" style={reduceEffects?undefined:{rotateY:rotation}}/>
  <div className="notebook-rings" aria-hidden="true">{Array.from({length:12},(_,i)=><span key={i}/>)}</div>
  <button className="notebook-study" type="button" onClick={()=>show({kind:'notebook',id:'sketchbook'})} aria-haspopup="dialog"><Box size={15} aria-hidden="true"/> Inspect the 3D sketchbook</button>
 </div>;
}
