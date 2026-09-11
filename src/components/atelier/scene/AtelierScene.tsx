import { AtelierArtwork } from "@/components/atelier/shared/AtelierArtwork";
import { atelierAssets } from "@/lib/atelier/assets";

export interface AtelierSceneProps { className?: string; }

/** Static scene contract. Chat 5 progressively enhances this after asset review. */
export function AtelierScene({ className }: AtelierSceneProps) {
  return <AtelierArtwork asset={atelierAssets.hero.poster} className={className} priority decorative />;
}
