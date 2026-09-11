'use client';
import type { MotionValue } from 'framer-motion';
import {ModelStage} from './ModelStage';
export interface AtelierSceneProps {className?:string;progress?:MotionValue<number>;}
export function AtelierScene({className,progress}:AtelierSceneProps) {
  return <div className={className}><ModelStage assetId="atelier-desk" studio progress={progress}/></div>;
}
