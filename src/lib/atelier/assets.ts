/**
 * Frozen public paths, separate from delivery status. Only the coordinator marks
 * an asset ready after reviewing Chat 2's export/manifest. Pending URLs are NOT fetched.
 */
export type AssetStatus = "pending" | "ready";
export interface AtelierImageAsset {
  src: `/${string}`;
  status: AssetStatus;
  width: number;
  height: number;
  alt: string;
}
export interface AtelierModelAsset {
  src: `/${string}`;
  status: AssetStatus;
}

export const ATELIER_ASSET_PATHS = {
  heroModel: "/models/atelier/atelier-desk.glb",
  heroPoster: "/art/atelier/atelier-desk-poster.webp",
  manifest: "/art/atelier/manifest.json",
  projects: {
    accessigo: "/art/projects/accessigo.webp",
    "sec-document-copilot": "/art/projects/sec-document-copilot.webp",
    "trial-of-knight": "/art/projects/trial-of-knight.webp",
    "dungeon-runner": "/art/projects/dungeon-runner.webp",
  },
} as const;

const pendingImage = (src: `/${string}`, alt: string): AtelierImageAsset => ({
  src, alt, status: "pending", width: 1600, height: 1000,
});

export const atelierAssets: {
  hero: { model: AtelierModelAsset; poster: AtelierImageAsset };
  projects: Record<keyof typeof ATELIER_ASSET_PATHS.projects, AtelierImageAsset>;
} = {
  hero: {
    model: { src: ATELIER_ASSET_PATHS.heroModel, status: "pending" },
    poster: pendingImage(ATELIER_ASSET_PATHS.heroPoster, "An artist's desk with a laptop, books, brushes and paint palette"),
  },
  projects: {
    accessigo: pendingImage(ATELIER_ASSET_PATHS.projects.accessigo, "Concept illustration of a welcoming entrance with a gently sloping ramp"),
    "sec-document-copilot": pendingImage(ATELIER_ASSET_PATHS.projects["sec-document-copilot"], "A research desk with papers, a magnifier and connected citations"),
    "trial-of-knight": pendingImage(ATELIER_ASSET_PATHS.projects["trial-of-knight"], "A storybook knight exploring stone platforms"),
    "dungeon-runner": pendingImage(ATELIER_ASSET_PATHS.projects["dungeon-runner"], "An adventurer beneath a dungeon arch with a tiny green slime"),
  },
};

export function canLoadAsset(asset: { status: AssetStatus }): boolean {
  return asset.status === "ready";
}

/** Chat 2 writes the delivery manifest, not the coordinator's runtime registry. */
export interface AtelierDeliveryManifest {
  schemaVersion: 1;
  requirementsRevision: 1;
  exporterVersion: string;
  files: Array<{
    path: `/${string}`;
    bytes: number;
    sha256: string;
    creator: string;
    license: string;
    source: string;
    width?: number;
    height?: number;
    triangles?: number;
    materials?: number;
    textures?: number;
    nodes?: string[];
    bounds?: { min: [number, number, number]; max: [number, number, number] };
    rotation?: [number, number, number];
  }>;
}
