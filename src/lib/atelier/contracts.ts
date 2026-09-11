/** Coordinator-owned contracts. Requirements revision is not an asset version. */
export const ATELIER_REQUIREMENTS_REVISION = 2;
export const ATELIER_CONTRACT_REVISION = 2;

/** `intro` is the home target; do not create a second `home` anchor or h1. */
export const ATELIER_SECTIONS = [
  { id: "intro", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "notebook", label: "Creative Lab" },
  { id: "contact", label: "Contact" },
] as const;
export type AtelierSectionId = (typeof ATELIER_SECTIONS)[number]["id"];

export const ATELIER_MODEL_NODES = {
  root: "AtelierRoot",
  laptopLid: "LaptopLidPivot",
  brush: "BrushSweepPivot",
  palette: "PaintPalette",
  waterJar: "WaterJar",
  sketchbook: "NotebookCoverPivot",
} as const;

export const ATELIER_MODEL_SPACE = {
  upAxis: "Y",
  floorY: 0,
  targetWidth: 4,
  centeredFootprint: true,
} as const;
