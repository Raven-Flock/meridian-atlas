import type { CautionFlag } from "./types";

export const FLAG_LABEL: Record<CautionFlag, string> = {
  pregnancy: "Pregnancy caution",
  pneumothorax: "Lung risk",
  artery: "Artery nearby",
  eye: "Eye",
  medulla: "Medulla — critical",
  fontanelle: "Open fontanelle",
  landmark: "Landmark only",
  perineum: "Not a self-care site",
};

export const STANDARD_LABEL = {
  classical: "Classical",
  "who-extra": "WHO extra",
  hong: "Hong series",
  nonstandard: "Non-standard",
} as const;
