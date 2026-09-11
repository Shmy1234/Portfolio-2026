import delivery from './catalog.generated.json';
export type AssetStatus = 'pending' | 'ready';
export interface AtelierImageAsset { src: `/${string}`; status: AssetStatus; width: number; height: number; alt: string; bytes?: number; }
export interface AtelierModelAsset { src: `/${string}`; status: AssetStatus; bytes?: number; }
export interface ExhibitAsset { poster: AtelierImageAsset; model: AtelierModelAsset; source: string; }
export const exhibitAssets = delivery.exhibits as unknown as Record<string, ExhibitAsset>;
export const atelierAssets = {
  hero: exhibitAssets['atelier-desk'],
  projects: Object.fromEntries(['accessigo','sec-document-copilot','skillsnap','pathfinder','trial-of-knight','dungeon-runner'].map(id => [id, exhibitAssets[id].poster])) as Record<string, AtelierImageAsset>,
};
export const ATELIER_ASSET_PATHS = {
  heroModel: atelierAssets.hero.model.src,
  heroPoster: atelierAssets.hero.poster.src,
  manifest: '/art/atelier/manifest.json',
  projects: Object.fromEntries(Object.entries(atelierAssets.projects).map(([id,p]) => [id,p.src])),
} as const;
export function canLoadAsset(asset: {status: AssetStatus}) { return asset.status === 'ready'; }
export const paperTexture = delivery.paper.src;
