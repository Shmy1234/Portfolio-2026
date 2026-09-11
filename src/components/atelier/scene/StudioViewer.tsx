'use client';
import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree, type ThreeEvent } from '@react-three/fiber';
import { useGLTF, OrbitControls } from '@react-three/drei';
import { Box3, Vector3, Group, OrthographicCamera, MathUtils, type Object3D } from 'three';
import type { MotionValue } from 'framer-motion';

export interface StudioViewerProps {
  url: string; active: boolean; reduced: boolean; studio?: boolean;
  progress?: MotionValue<number>; pointer?: {x: MotionValue<number>; y: MotionValue<number>};
  lidOpen?: boolean; lampOn?: boolean; notebookOpen?: boolean; exploded?: boolean;
  turn?: number; resetVersion?: number; onAction?: (action: string) => void; onReady: () => void; onFailure: () => void;
}
function Scene({url,active,reduced,studio=false,progress,pointer,lidOpen=true,lampOn=true,notebookOpen=false,exploded=false,turn=0,resetVersion=0,onAction,onReady,onFailure}: StudioViewerProps) {
  const gltf = useGLTF(url);
  // Clone the object hierarchy, not the cached immutable geometry/material resources.
  const model = useMemo(() => gltf.scene.clone(true), [gltf.scene]);
  const root = useRef<Group>(null);
  const {camera, size, invalidate, gl} = useThree();
  const ready = useRef(false);
  const layout = useMemo(() => {
    model.updateMatrixWorld(true);
    const box = new Box3().setFromObject(model);
    const center = box.getCenter(new Vector3()), span = box.getSize(new Vector3());
    const layers: Array<{object:Object3D;position:Vector3;index:number}> = [];
    model.traverse(object => {
      if (object.name.startsWith('Layer') && object.type === 'Object3D') layers.push({object,position:object.position.clone(),index:layers.length});
    });
    return {box, center, span, layers, lid:model.getObjectByName('LaptopLidPivot'), cover:model.getObjectByName('NotebookCoverPivot')};
  }, [model]);
  useEffect(() => {
    if (!(camera instanceof OrthographicCamera)) return;
    const {center,span}=layout;
    const extent=Math.max(span.x,span.y,span.z);
    // Fit the projected bounding corners rather than guessing screen-space coverage.
    camera.position.copy(center).add(new Vector3(5,4.9,7).normalize().multiplyScalar(extent*2.6));
    camera.lookAt(center);camera.zoom=1;camera.updateMatrixWorld(true);
    const corners: Vector3[]=[];
    // Fit the original undeformed bounds, even if Reset follows a layer expansion.
    const box=layout.box;
    for (const x of [box.min.x,box.max.x]) for(const y of [box.min.y,box.max.y]) for(const z of [box.min.z,box.max.z]) corners.push(new Vector3(x,y,z).applyMatrix4(camera.matrixWorldInverse));
    const width=Math.max(...corners.map(p=>p.x))-Math.min(...corners.map(p=>p.x));
    const height=Math.max(...corners.map(p=>p.y))-Math.min(...corners.map(p=>p.y));
    camera.zoom=Math.min(size.width/(width*1.14),size.height/(height*1.14));
    camera.near=.01;camera.far=100;camera.updateProjectionMatrix();invalidate();
  }, [camera,size.width,size.height,layout,invalidate,resetVersion]);
  useEffect(() => {
    if (!active) return;
    invalidate();
    const cleanups = [progress?.on('change',invalidate), pointer?.x.on('change',invalidate), pointer?.y.on('change',invalidate)];
    return () => cleanups.forEach(clean => clean?.());
  }, [active,progress,pointer,invalidate]);
  useEffect(() => {if(active) invalidate();}, [active,lidOpen,lampOn,notebookOpen,exploded,turn,reduced,invalidate]);
  useEffect(() => {
    const canvas=gl.domElement;
    const lost=()=>onFailure();
    canvas.addEventListener('webglcontextlost',lost);
    return () => {canvas.removeEventListener('webglcontextlost',lost);canvas.style.cursor='';};
  }, [gl,onFailure]);
  useFrame((_,dt) => {
    if (!active || !root.current) return;
    if (!ready.current) {ready.current=true; onReady();}
    const step=1-Math.exp(-Math.min(dt,.05)*9);
    const p=reduced?0:progress?.get() ?? 0;
    const targetY=turn+(reduced?0:(pointer?.x.get() ?? 0)*.075 + p*.19);
    const targetX=reduced?0:-(pointer?.y.get() ?? 0)*.035;
    let moving=false;
    const approach=(object:Object3D,axis:'x'|'y'|'z',target:number,position=false) => {
      const v=position?object.position:object.rotation;
      const difference=target-v[axis];
      v[axis]=reduced?target:Math.abs(difference)<.0003?target:MathUtils.lerp(v[axis],target,step);
      moving ||= !reduced && Math.abs(difference)>.0003;
    };
    approach(root.current,'y',targetY);approach(root.current,'x',targetX);
    if(layout.lid) approach(layout.lid,'x',lidOpen ? .08 : -1.22);
    if(layout.cover && studio) approach(layout.cover,'z',notebookOpen ? 2.3 : .28);
    if(!studio) for(const layer of layout.layers) approach(layer.object,'y',layer.position.y+(exploded?(layer.index+1)*.18:0),true);
    const palette=model.getObjectByName('PaintPalette');
    if(palette) approach(palette,'y',exploded ? .22 : 0);
    const brush=model.getObjectByName('BrushSweepPivot');
    if(brush) approach(brush,'y',exploded?-.34:0);
    const parent=gl.domElement.closest('[data-model-viewport]') as HTMLElement | null;
    if(parent) {
      parent.dataset.frames=String(Number(parent.dataset.frames ?? 0)+1);
      queueMicrotask(()=> {if(parent.isConnected){parent.dataset.drawCalls=String(gl.info.render.calls);parent.dataset.triangles=String(gl.info.render.triangles);}});
      parent.dataset.lid=String(lidOpen);
      parent.dataset.exploded=String(exploded);
      parent.dataset.layerCount=String(layout.layers.length);
      parent.dataset.layerOffset=String(Math.max(0,...layout.layers.map(layer=>Math.abs(layer.object.position.y-layer.position.y))));
      parent.dataset.sceneTurn=String(root.current.rotation.y);
      parent.dataset.cameraPosition=JSON.stringify(camera.position.toArray());
      parent.dataset.cameraZoom=String(camera instanceof OrthographicCamera ? camera.zoom : 1);
    }
    if (moving) invalidate();
  });
  const hit=(event:ThreeEvent<MouseEvent>) => {
    if(event.delta>4) return;
    let object:Object3D|null=event.object;
    while(object && !object.userData.interaction) object=object.parent;
    const action=object?.userData.interaction ? String(object.userData.interaction) : !studio ? 'layers' : null;
    if(!action) return;
    event.stopPropagation();
    // Record only real raycast hits, not the equivalent HTML control actions.
    const viewport=gl.domElement.closest('[data-model-viewport]') as HTMLElement | null;
    if(viewport) {
      viewport.dataset.meshHits=String(Number(viewport.dataset.meshHits ?? 0)+1);
      viewport.dataset.meshAction=action;
    }
    onAction?.(action);
  };
  return <>
    <ambientLight intensity={1.2} />
    <hemisphereLight args={['#fff0d5','#718b88',1.5]} />
    <directionalLight position={[-4,7,5]} intensity={3.0} color="#ffe5bb" />
    <directionalLight position={[4,3,-3]} intensity={1.4} color="#c9e0e4" />
    {studio && lampOn && <pointLight position={[1.6,1.7,-.2]} color="#ffc477" intensity={2.8} distance={4} decay={2} />}
    <group ref={root}>
      <primitive object={model} dispose={null} onClick={hit}
        onPointerOver={() => {gl.domElement.style.cursor='pointer';}}
        onPointerOut={() => {gl.domElement.style.cursor='';}} />
    </group>
    {/* Reset only the orbit controller, clearing its damping inertia; cached models remain mounted. */}
    {!studio && <OrbitControls key={resetVersion} target={layout.center} enableZoom={false} enablePan={false}
      enableDamping={!reduced} dampingFactor={.12} enabled={active && !reduced && matchMedia('(pointer:fine)').matches}
      minPolarAngle={.5} maxPolarAngle={1.5} minAzimuthAngle={-.6} maxAzimuthAngle={1.6} />}
  </>;
}
const CAMERA={position:[5,4.9,7] as [number,number,number],near:.01,far:100};
const GL={alpha:true,antialias:true,powerPreference:'low-power' as const};
export default function StudioViewer(props:StudioViewerProps) {
  return <Canvas orthographic dpr={[1,1.5]} frameloop={props.active?'demand':'never'}
    gl={GL}
    camera={CAMERA}
    onCreated={({gl}) => {
      gl.domElement.setAttribute('aria-hidden','true');
    }}>
      <Scene {...props} />
  </Canvas>;
}

export function clearModel(url:string) {useGLTF.clear(url);}
