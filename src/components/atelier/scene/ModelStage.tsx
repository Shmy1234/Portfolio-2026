'use client';
import { Component, Suspense, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import dynamic from 'next/dynamic';
import { useMotionValue, type MotionValue } from 'framer-motion';
import { Lightbulb, Laptop, BookOpen, Palette, RotateCcw, Box, ArrowLeft, ArrowRight, Layers } from 'lucide-react';
import { useEffects } from '@/contexts/EffectsContext';
import { useSceneVisibility } from '@/hooks/atelier/useSceneVisibility';
import { exhibitAssets } from '@/lib/atelier/assets';
import { AtelierArtwork } from '@/components/atelier/shared/AtelierArtwork';
import { useExhibit } from '@/components/atelier/editorial/ExhibitProvider';
const StudioViewer=dynamic(() => import('./StudioViewer'), {ssr:false});
class ModelBoundary extends Component<{children:ReactNode;onFailure:(reason?:string)=>void},{failed:boolean}> {
  state={failed:false};
  static getDerivedStateFromError() {return {failed:true};}
  componentDidCatch(error:Error) {this.props.onFailure(error.message);}
  render() {return this.state.failed?null:this.props.children;}
}
export function ModelStage({assetId,studio=false,progress}:{assetId:string;studio?:boolean;progress?:MotionValue<number>}) {
  const asset=exhibitAssets[assetId];
  const {ref,visible}=useSceneVisibility();
  const {reduceEffects,hydrated}=useEffects();
  const {open:exhibitOpen}=useExhibit();
  const [requested,setRequested]=useState(false);
  const [ready,setReady]=useState(false);
  const [failed,setFailed]=useState(false);
  const [attempt,setAttempt]=useState(0);
  const [saveData,setSaveData]=useState(true);
  const [lidOpen,setLidOpen]=useState(true),[lampOn,setLampOn]=useState(true),[notebookOpen,setNotebookOpen]=useState(false);
  const [exploded,setExploded]=useState(false),[turn,setTurn]=useState(0);
  const [resetVersion,setResetVersion]=useState(0);
  const [status,setStatus]=useState('');
  const [failureReason,setFailureReason]=useState('');
  const x=useMotionValue(0),y=useMotionValue(0);
  const pointer=useMemo(()=>({x,y}),[x,y]);
  const onFailure=useCallback((reason='Model loading or WebGL initialization failed.')=> {setFailureReason(reason);setFailed(true);setReady(false);setStatus('3D is unavailable. The illustration and all page content remain usable.');},[]);
  const onReady=useCallback(()=>{setReady(true);setFailureReason('');},[]);
  useEffect(()=> {
    const connection=(navigator as Navigator & {connection?:{saveData?:boolean}}).connection;
    setSaveData(!!connection?.saveData);
  },[]);
  // Model loading is a progressive enhancement, deferred until useful. Save-Data is opt-in.
  useEffect(()=> {
    if(!hydrated || !visible || reduceEffects || saveData || (studio && exhibitOpen)) return;
    const id=window.setTimeout(()=>setRequested(true),120);
    return ()=>window.clearTimeout(id);
  },[hydrated,visible,reduceEffects,saveData,studio,exhibitOpen]);
  const enabled=requested && !failed && (!studio || !exhibitOpen);
  useEffect(()=> {
    if(!enabled) {setReady(false);return;}
    if(!visible) return;
    const id=window.setTimeout(()=> {if(!ready) onFailure();},20000);
    return ()=>window.clearTimeout(id);
  },[enabled,visible,ready,onFailure,attempt]);
  const action=useCallback((name:string)=> {
    if(name==='lamp') {setLampOn(v=>!v);setStatus('Studio light changed.');}
    else if(name==='laptop') {setLidOpen(v=>!v);setStatus('Laptop lid changed.');}
    else if(name==='notebook') {setNotebookOpen(v=>!v);setStatus('Sketchbook cover changed.');}
    else {setExploded(v=>!v);setStatus(studio?'Paint palette study changed.':'Illustration layers changed.');}
  },[studio]);
  const reset=()=>{setLidOpen(true);setLampOn(true);setNotebookOpen(false);setExploded(false);setTurn(0);setResetVersion(v=>v+1);x.set(0);y.set(0);setStatus('View reset.');};
  if(!asset) return null;
  return <div ref={ref} className={`model-stage ${studio?'model-stage-studio':'model-stage-exhibit'}`} data-scene-id={assetId}>
    <div className="model-viewport" data-model-viewport data-model-error={failureReason || undefined} data-model-state={failed?'error':ready?'ready':requested?'loading':'poster'}
      onPointerMove={event=>{
        if(reduceEffects||event.pointerType!=='mouse'||!studio) return;
        const r=event.currentTarget.getBoundingClientRect();x.set((event.clientX-r.left)/r.width-.5);y.set((event.clientY-r.top)/r.height-.5);
      }} onPointerLeave={()=>{x.set(0);y.set(0);}}>
      <div className={`model-poster ${ready?'model-poster-replaced':''}`}>
        <AtelierArtwork asset={asset.poster} priority={studio} />
      </div>
      {enabled && <div className="model-canvas" data-3d-surface>
        <ModelBoundary key={attempt} onFailure={onFailure}>
          <Suspense fallback={null}><StudioViewer url={asset.model.src} studio={studio} active={visible} reduced={reduceEffects}
            progress={progress} pointer={pointer} lidOpen={lidOpen} lampOn={lampOn} notebookOpen={notebookOpen}
            exploded={exploded} turn={turn} resetVersion={resetVersion} onAction={action} onReady={onReady} onFailure={onFailure} />
          </Suspense>
        </ModelBoundary>
      </div>}
      {!ready && <button className="model-load" type="button" onClick={async()=>{
        try {
          if(failed) {const viewer=await import('./StudioViewer');viewer.clearModel(asset.model.src);}
          setFailureReason('');setFailed(false);setAttempt(v=>v+1);setRequested(true);setStatus('Loading the 3D illustration.');
        } catch {onFailure();}
      }}>
        <Box size={16} aria-hidden="true" /> {failed?'Retry 3D':requested?'Loading 3D · retry':'Explore in 3D'}
      </button>}
      <span className="model-edition" aria-hidden="true">{studio?'STUDIO STUDY / 01':'OBJECT STUDY / ROTATE & EXPLORE'}</span>
    </div>
    {ready && <div className="model-controls" aria-label={studio?'Studio controls':'Model controls'}>
      {studio?<>
        <button type="button" onClick={()=>action('laptop')} aria-pressed={lidOpen}><Laptop size={16} aria-hidden="true" /> Laptop</button>
        <button type="button" onClick={()=>action('lamp')} aria-pressed={lampOn}><Lightbulb size={16} aria-hidden="true" /> Light</button>
        <button type="button" onClick={()=>action('notebook')} aria-pressed={notebookOpen}><BookOpen size={16} aria-hidden="true" /> Notebook</button>
        <button type="button" onClick={()=>action('palette')} aria-pressed={exploded}><Palette size={16} aria-hidden="true" /> Paint</button>
      </>:<>
        <button type="button" onClick={()=>setTurn(t=>Math.max(-.65,t-.22))} aria-label="Rotate model left"><ArrowLeft size={16}/></button>
        <button type="button" onClick={()=>setTurn(t=>Math.min(.65,t+.22))} aria-label="Rotate model right"><ArrowRight size={16}/></button>
        <button type="button" onClick={()=>action('layers')} aria-pressed={exploded}><Layers size={16} aria-hidden="true"/> Explore layers</button>
      </>}
      <button type="button" onClick={reset} aria-label="Reset model view"><RotateCcw size={16} aria-hidden="true"/></button>
    </div>}
    <p className="model-hint">{studio?'A working metaphor. Move your cursor; click the objects.':'Original 3D illustration, not a product screenshot. Drag on desktop or use the controls.'}</p>
    <span className="sr-only" role="status" aria-live="polite">{status}</span>
  </div>;
}
