import type { Point } from "./types";
import { COORD } from "./photo-coords";

export type AtlasLabel = { text: string; x: number; y: number };
export type AtlasGuide = { x1: number; y1: number; x2: number; y2: number; text: string };
export type AtlasDot = {
  x: number;
  y: number;
  /** Empty string draws the dot with no name chip. */
  code: string;
  place?: "above" | "below" | "left" | "right";
};

export type PhotoMark = {
  plate: string;
  x: number;
  y: number;
  labels: AtlasLabel[];
  guide?: AtlasGuide;
  note: string;
  hidden?: string;
  /** When set, every dot is drawn and the single x/y marker is not. */
  dots?: AtlasDot[];
};

export type Pathway = {
  plate: "body-front" | "body-back";
  route: Array<[number, number]>;
  note: string;
};

const NOTE = "Photograph of the region. The dot is the charted area. Use the steps to finish the measurement.";

const HIDDEN: Record<string, string> = {
  st17: "ST17 is the center of the nipple. It is a landmark on the chart, not a point to press or needle. No photo is shown.",
  ren1: "REN1 is on the perineum, midway between the anus and the genitals. No photo is shown. Licensed practice only.",
  du1: "DU1 is midway between the tip of the coccyx and the anus. No photo is shown. Licensed practice only.",
};

const PLATE_LABELS: Record<string, AtlasLabel[]> = {
  hand: [
    { text: "wrist", x: 62, y: 14 },
    { text: "thumb", x: 24, y: 64 },
  ],
  palm: [
    { text: "wrist crease", x: 74, y: 16 },
    { text: "thenar", x: 28, y: 36 },
  ],
  arm: [
    { text: "elbow crease", x: 76, y: 16 },
    { text: "wrist", x: 76, y: 80 },
  ],
  "arm-outer": [
    { text: "elbow", x: 76, y: 16 },
    { text: "wrist", x: 76, y: 80 },
  ],
  shoulder: [
    { text: "shoulder tip", x: 62, y: 18 },
    { text: "armpit crease", x: 22, y: 58 },
  ],
  knee: [
    { text: "kneecap", x: 60, y: 32 },
    { text: "shin", x: 48, y: 74 },
  ],
  popliteal: [
    { text: "knee crease", x: 74, y: 42 },
    { text: "calf", x: 74, y: 70 },
  ],
  "ankle-in": [
    { text: "inner ankle bone", x: 28, y: 58 },
    { text: "Achilles", x: 74, y: 74 },
  ],
  "ankle-out": [
    { text: "outer ankle bone", x: 76, y: 54 },
    { text: "Achilles", x: 36, y: 64 },
  ],
  foot: [
    { text: "ankle", x: 62, y: 12 },
    { text: "big toe", x: 14, y: 82 },
  ],
  sole: [
    { text: "ball of the foot", x: 46, y: 30 },
    { text: "heel", x: 48, y: 78 },
  ],
  face: [
    { text: "eyebrow", x: 22, y: 38 },
    { text: "nostril", x: 70, y: 58 },
  ],
  side: [
    { text: "temple", x: 16, y: 40 },
    { text: "ear", x: 72, y: 52 },
  ],
  neck: [
    { text: "jaw", x: 18, y: 28 },
    { text: "neck muscle", x: 78, y: 48 },
  ],
  abdomen: [
    { text: "navel", x: 36, y: 48 },
    { text: "midline", x: 40, y: 28 },
  ],
  chest: [
    { text: "notch", x: 64, y: 40 },
    { text: "collarbone", x: 22, y: 50 },
  ],
  back: [
    { text: "spine", x: 62, y: 22 },
    { text: "neck knob", x: 36, y: 14 },
  ],
  "low-back": [
    { text: "spine", x: 34, y: 36 },
    { text: "waist", x: 74, y: 58 },
  ],
  hip: [
    { text: "hip", x: 22, y: 36 },
    { text: "thigh", x: 70, y: 68 },
  ],
  vertex: [
    { text: "anterior scalp", x: 50, y: 14 },
    { text: "ear", x: 10, y: 63 },
  ],
};

type Pin = {
  plate: string;
  x: number;
  y: number;
  guide?: AtlasGuide;
  extra?: string;
  labels?: AtlasLabel[];
};

const PINS: Record<string, Pin> = {
  li4: {
    plate: "hand",
    x: 38,
    y: 52,
    labels: [
      { text: "web", x: 22, y: 42 },
      { text: "index bone", x: 52, y: 64 },
    ],
  },
  pc6: {
    plate: "arm",
    x: 50,
    y: 69,
    guide: { x1: 50, y1: 80, x2: 50, y2: 69, text: "2 cun" },
    labels: [{ text: "between tendons", x: 72, y: 64 }],
  },
  pc8: { plate: "palm", x: 52, y: 40, labels: [{ text: "center of the palm", x: 72, y: 36 }] },
  lu5: { plate: "arm", x: 42, y: 18, labels: [{ text: "thumb side of tendon", x: 22, y: 28 }] },
  lu7: {
    plate: "arm",
    x: 42,
    y: 74,
    guide: { x1: 42, y1: 80, x2: 42, y2: 74, text: "1.5 cun" },
  },
  lu9: { plate: "arm", x: 40, y: 80 },
  ht7: { plate: "arm", x: 56, y: 78, labels: [{ text: "ulnar wrist", x: 74, y: 72 }] },
  li11: {
    plate: "arm",
    x: 44,
    y: 20,
    extra: " Outer end of the elbow crease. Bend the elbow to see it; this photo shows the inner crease.",
  },
  st36: {
    plate: "knee",
    x: 52,
    y: 66,
    guide: { x1: 60, y1: 48, x2: 52, y2: 66, text: "3 cun" },
    labels: [{ text: "beside the shin", x: 30, y: 70 }],
  },
  gb34: { plate: "knee", x: 42, y: 62, labels: [{ text: "below the outer knee", x: 22, y: 58 }] },
  sp9: { plate: "knee", x: 64, y: 52, labels: [{ text: "inner knee hollow", x: 78, y: 46 }] },
  sp6: {
    plate: "ankle-in",
    x: 50,
    y: 40,
    guide: { x1: 42, y1: 64, x2: 50, y2: 40, text: "3 cun" },
    labels: [{ text: "behind the shin", x: 72, y: 36 }],
  },
  ki3: { plate: "ankle-in", x: 56, y: 66, labels: [{ text: "hollow", x: 74, y: 60 }] },
  ki1: { plate: "sole", x: 50, y: 34, labels: [{ text: "sole hollow", x: 72, y: 38 }] },
  bl40: { plate: "popliteal", x: 48, y: 46 },
  bl60: { plate: "ankle-out", x: 36, y: 54, labels: [{ text: "behind the outer ankle", x: 22, y: 48 }] },
  lv3: { plate: "foot", x: 34, y: 68, labels: [{ text: "groove", x: 52, y: 62 }] },
  yintang: { plate: "face", x: 50, y: 42 },
  li20: { plate: "face", x: 58, y: 59 },
  du26: { plate: "face", x: 50, y: 64, labels: [{ text: "philtrum", x: 70, y: 64 }] },
  gb20: { plate: "side", x: 62, y: 64, labels: [{ text: "skull base", x: 78, y: 56 }] },
  gb21: { plate: "shoulder", x: 38, y: 14, labels: [{ text: "top of the shoulder muscle", x: 18, y: 24 }] },
  lu1: { plate: "chest", x: 78, y: 62, labels: [{ text: "under the outer collarbone", x: 22, y: 70 }] },
  ren17: {
    plate: "chest",
    x: 50,
    y: 86,
    extra: " On the breastbone, level with the 4th rib space. This photo stops at the upper chest — count the rib spaces down from the notch.",
  },
  ren6: {
    plate: "abdomen",
    x: 51,
    y: 62,
    guide: { x1: 51, y1: 55, x2: 51, y2: 62, text: "1.5 cun" },
  },
  ren4: {
    plate: "abdomen",
    x: 51,
    y: 69,
    guide: { x1: 51, y1: 55, x2: 51, y2: 69, text: "3 cun" },
  },
  st25: { plate: "abdomen", x: 64, y: 55, labels: [{ text: "2 cun from the navel", x: 74, y: 46 }] },
  bl23: {
    plate: "low-back",
    x: 58,
    y: 38,
    labels: [{ text: "level with the waist", x: 74, y: 32 }],
  },
  du14: { plate: "back", x: 53, y: 10 },
  gb30: { plate: "hip", x: 42, y: 46, extra: " In the gluteal muscle, one-third of the way from the bony hip toward the tailbone. The shorts cover the exact spot." },
  bl36: { plate: "hip", x: 48, y: 62 },
  bl54: { plate: "hip", x: 55, y: 52 },
  gb29: { plate: "hip", x: 40, y: 36 },
  du2: { plate: "hip", x: 58, y: 54, extra: " On the sacral midline, at the sacral hiatus. This photo is a side view, so the dot sits on the back of the glute as close as the frame allows. The cleft itself is not shown." },
  heding: { plate: "knee", x: 60, y: 36, extra: " At the midpoint of the top edge of the kneecap." },
  "erjian-apex": { plate: "side", x: 58, y: 42, extra: " At the tip of the ear, the highest point of the pinna. Not LI2." },
  jianqian: { plate: "shoulder", x: 48, y: 32, extra: " On the front of the shoulder muscle, midway toward the armpit crease. One side is shown." },
  shiqizhui: {
    plate: "low-back",
    x: 48,
    y: 52,
    extra: " On the midline below the 5th lumbar spinous process. The waistband may cover the sacrum, so the dot stays on the low back above the shorts.",
  },
  bl67: { plate: "foot", x: 66, y: 77 },
  gb44: { plate: "foot", x: 59, y: 82 },
  st45: { plate: "foot", x: 42, y: 88 },
  lv1: { plate: "foot", x: 31, y: 85 },
  sp1: { plate: "foot", x: 23, y: 85 },
  st41: { plate: "foot", x: 48, y: 18 },
  st42: { plate: "foot", x: 44, y: 36 },
  st43: { plate: "foot", x: 44, y: 66 },
  st44: { plate: "foot", x: 45, y: 77 },
  sp2: { plate: "foot", x: 23, y: 76 },
  sp3: { plate: "foot", x: 25, y: 70 },
  sp4: { plate: "foot", x: 33, y: 54 },
  lv2: { plate: "foot", x: 35, y: 78 },
  gb41: { plate: "foot", x: 58, y: 62 },
  gb42: { plate: "foot", x: 58, y: 70 },
  gb43: { plate: "foot", x: 62, y: 74 },
  bl63: { plate: "foot", x: 62, y: 40 },
  bl64: { plate: "foot", x: 64, y: 56 },
  bl65: { plate: "foot", x: 65, y: 70 },
  bl66: { plate: "foot", x: 66, y: 76 },
  lv7: { plate: "knee", x: 66, y: 66 },
  ht1: { plate: "shoulder", x: 52, y: 56 },
  lu11: { plate: "hand", x: 18, y: 60 },
  li1: { plate: "hand", x: 38, y: 84 },
  li2: { plate: "hand", x: 40, y: 64 },
  li3: { plate: "hand", x: 40, y: 58 },
  li5: { plate: "hand", x: 40, y: 22 },
  si1: { plate: "hand", x: 74, y: 72 },
  si3: { plate: "hand", x: 75, y: 52 },
  si4: { plate: "hand", x: 66, y: 28 },
  si5: { plate: "hand", x: 66, y: 24 },
  si6: { plate: "hand", x: 58, y: 22 },
  ht9: { plate: "hand", x: 70, y: 73 },
  pc5: {
    plate: "arm",
    x: 50,
    y: 64,
    extra: " Three cun above the wrist crease, between the two central tendons. Same line as PC6, one cun closer to the elbow.",
  },
  pc7: { plate: "arm", x: 50, y: 80, labels: [{ text: "middle of the wrist crease", x: 74, y: 74 }] },
  sj1: { plate: "hand", x: 64, y: 82 },
  sj2: { plate: "hand", x: 64, y: 58 },
  sj3: { plate: "hand", x: 60, y: 48 },
  sj4: { plate: "hand", x: 50, y: 18 },
  sj7: {
    plate: "arm",
    x: 58,
    y: 64,
    extra: " Outer forearm, on the radial side of the ulna, level with SJ6. This photo shows the inner side — keep the same distance above the wrist crease, then roll the arm over.",
  },
  ki5: { plate: "ankle-in", x: 46, y: 76 },
  bl9: { plate: "side", x: 70, y: 58, extra: " On the occipital scalp, 2.5 cun above the posterior hairline, 1.3 cun from the midline. One side is shown." },
  gb19: { plate: "side", x: 66, y: 64, extra: " On the occiput, directly above GB20, level with the upper border of the external occipital prominence." },
};

function num(text: string, pattern: RegExp): number | null {
  const match = text.match(pattern);
  if (!match?.[1]) return null;
  const value = Number(match[1]);
  return Number.isFinite(value) ? value : null;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function at(x: number, y: number, bounds?: { x: [number, number]; y: [number, number] }) {
  const xb = bounds?.x ?? [8, 92];
  const yb = bounds?.y ?? [8, 92];
  return {
    x: Math.round(clamp(x, xb[0], xb[1]) * 10) / 10,
    y: Math.round(clamp(y, yb[0], yb[1]) * 10) / 10,
  };
}

type Spot = { plate: string; x: number; y: number; guide?: AtlasGuide; extra?: string; labels?: AtlasLabel[] };

const CROWN_NOTE = " Rear view of the crown. The ears sit lower in the frame than the top of the head. A cun here is that person’s body inch.";
const CROWN_SIDE = " One side is marked. The other side is the same distance from the midline.";

/** Vertex and nearby scalp points. Coordinates are percent on public/atlas/vertex.jpg. */
const CROWN: Record<string, Spot> = {
  du20: {
    plate: "vertex",
    x: 50,
    y: 48,
    guide: { x1: 18, y1: 48, x2: 82, y2: 48, text: "crown" },
    extra: CROWN_NOTE + " Du20 is on the midline of the crown. In this rear view the ears sit lower in the frame than the top of the head.",
  },
  du21: { plate: "vertex", x: 50, y: 39, extra: CROWN_NOTE + " Du21 is 1.5 cun anterior to Du20, toward the hairline at the top of this photo." },
  du19: { plate: "vertex", x: 50, y: 57, extra: CROWN_NOTE + " Du19 is 1.5 cun posterior to Du20, toward the nape." },
  du18: { plate: "vertex", x: 50, y: 66, extra: CROWN_NOTE + " Du18 is 3 cun posterior to Du20, still on the midline before the nape." },
  du22: { plate: "vertex", x: 50, y: 30, extra: CROWN_NOTE + " Du22 is 2 cun behind the anterior hairline, 3 cun anterior to Du20." },
  du23: { plate: "vertex", x: 50, y: 24, extra: CROWN_NOTE + " Du23 is 1 cun behind the anterior hairline, on the midline." },
  bl4: { plate: "vertex", x: 63, y: 21, extra: CROWN_NOTE + CROWN_SIDE + " BL4 is 0.5 cun inside the anterior hairline." },
  bl5: { plate: "vertex", x: 63, y: 26, extra: CROWN_NOTE + CROWN_SIDE + " BL5 is 1 cun inside the anterior hairline." },
  bl6: { plate: "vertex", x: 63, y: 33, extra: CROWN_NOTE + CROWN_SIDE + " BL6 is 2.5 cun inside the anterior hairline." },
  bl7: { plate: "vertex", x: 63, y: 42, extra: CROWN_NOTE + CROWN_SIDE + " BL7 is 4 cun inside the anterior hairline, just anterior to the Du20 level." },
  bl8: { plate: "vertex", x: 63, y: 51, extra: CROWN_NOTE + CROWN_SIDE + " BL8 is 5.5 cun inside the anterior hairline, just posterior to the Du20 level." },
  sishencong: { plate: "vertex", x: 50, y: 48, extra: "" },
};

type GroupFig = { dots: AtlasDot[]; note: string; plate?: string; guide?: AtlasGuide };

/** One catalog entry that is really a pair or a cluster. Every member is marked. */
const GROUP_FIG: Record<string, GroupFig> = {
  sishencong: {
    plate: "vertex",
    guide: { x1: 18, y1: 36, x2: 82, y2: 36, text: "crown" },
    note:
      " Rear view of the crown. Four extra points, one cun anterior, posterior, and to each side of Du20. Du20 in the center is the landmark, not one of the four.",
    dots: [
      { x: 50, y: 31, code: "Anterior", place: "above" },
      { x: 50, y: 41, code: "Posterior", place: "below" },
      { x: 41, y: 36, code: "Left", place: "left" },
      { x: 59, y: 36, code: "Right", place: "right" },
      { x: 50, y: 36, code: "Du20", place: "right" },
    ],
  },
  dingchuan: {
    plate: "back",
    note: " Both sides are marked, 0.5 cun lateral to the big vertebra at the base of the neck.",
    dots: [
      { x: 48.3, y: 16, code: "Dingchuan", place: "left" },
      { x: 51.7, y: 16, code: "Dingchuan", place: "right" },
    ],
  },
  zigong: {
    plate: "abdomen",
    note: " Both sides are marked, 3 cun lateral to Ren3, on the lower abdomen.",
    dots: [
      { x: 37, y: 73.6, code: "Zigong", place: "above" },
      { x: 65, y: 73.6, code: "Zigong", place: "above" },
    ],
  },
  taiyang: {
    plate: "side",
    note: " This view shows one temple. The other temple has the same hollow, about 1 cun behind the midpoint of the outer eyebrow and the outer corner of the eye.",
    dots: [{ x: 26, y: 40, code: "Taiyang", place: "above" }],
  },
  baxie: {
    plate: "hand",
    note: " Four webs on this hand, where the red and white skin meet when the fist is loose. The other hand matches. Eight points in the full set.",
    dots: [
      { x: 32, y: 47, code: "1–2", place: "left" },
      { x: 46, y: 59, code: "2–3", place: "below" },
      { x: 55, y: 58, code: "3–4", place: "below" },
      { x: 63, y: 57, code: "4–5", place: "right" },
    ],
  },
  bafeng: {
    plate: "foot",
    note: " Four webs on this foot, at the red and white skin. The other foot matches. Eight points in the full set.",
    dots: [
      { x: 32, y: 76, code: "1–2", place: "left" },
      { x: 42, y: 78, code: "2–3", place: "below" },
      { x: 50, y: 76, code: "3–4", place: "below" },
      { x: 58, y: 74, code: "4–5", place: "right" },
    ],
  },
  sifeng: {
    plate: "palm",
    note: " Four creases on this palm, at the middle joint of the index, middle, ring, and little fingers. The other hand matches. Not the thumb.",
    dots: [
      { x: 41, y: 83, code: "Index", place: "left" },
      { x: 53, y: 86, code: "Middle", place: "below" },
      { x: 64, y: 83, code: "Ring", place: "right" },
      { x: 73, y: 83, code: "Little", place: "right" },
    ],
  },
  yaotongxue: {
    plate: "hand",
    note: " Both points of the pair, on the back of the hand between the metacarpal bones.",
    dots: [
      { x: 46, y: 40, code: "2–3", place: "left" },
      { x: 62, y: 38, code: "4–5", place: "right" },
    ],
  },
  xiyan: {
    plate: "knee",
    note: " Both eyes of the knee, in the hollows beside the patellar ligament. The lateral eye is also ST35. The medial eye is the extra point.",
    dots: [
      { x: 62, y: 52, code: "Lateral", place: "right" },
      { x: 46, y: 52, code: "Medial", place: "left" },
    ],
  },
  yaoyan: {
    plate: "low-back",
    note: " Both waist eyes, about 3.5 cun lateral to the lower border of L4.",
    dots: [
      { x: 43, y: 51, code: "Yaoyan", place: "above" },
      { x: 57, y: 51, code: "Yaoyan", place: "above" },
    ],
  },
  jiaji: {
    plate: "back",
    note: " The full set is 34 points, 0.5 cun either side of the spine from T1 through L5. This crop shows the upper pairs. The row continues down the low back at the same distance from the midline.",
    dots: [
      { x: 48.3, y: 21, code: "Jiaji", place: "left" },
      { x: 51.7, y: 21, code: "", place: "right" },
      { x: 48.3, y: 27, code: "", place: "left" },
      { x: 51.7, y: 27, code: "", place: "right" },
      { x: 48.3, y: 32, code: "", place: "left" },
      { x: 51.7, y: 32, code: "", place: "right" },
      { x: 48.3, y: 37, code: "", place: "left" },
      { x: 51.7, y: 37, code: "", place: "right" },
      { x: 48.3, y: 43, code: "", place: "left" },
      { x: 51.7, y: 43, code: "", place: "right" },
      { x: 48.3, y: 48, code: "", place: "left" },
      { x: 51.7, y: 48, code: "", place: "right" },
      { x: 48.3, y: 54, code: "", place: "left" },
      { x: 51.7, y: 54, code: "", place: "right" },
    ],
  },
  "ex-ue11": {
    plate: "hand",
    note: " The ten fingertips. This hand shows five. The other hand matches. Each mark is the center of a fingertip.",
    dots: [
      { x: 18, y: 61, code: "Thumb", place: "left" },
      { x: 41, y: 82, code: "Index", place: "left" },
      { x: 51, y: 83, code: "Middle", place: "below" },
      { x: 60, y: 80, code: "Ring", place: "right" },
      { x: 66, y: 73, code: "Little", place: "right" },
    ],
  },
  "ex-le12": {
    plate: "foot",
    note: " The ten toe tips. This foot shows five. The other foot matches.",
    dots: [
      { x: 26, y: 84, code: "1", place: "left" },
      { x: 39, y: 84, code: "2", place: "below" },
      { x: 48, y: 85, code: "3", place: "below" },
      { x: 57, y: 81, code: "4", place: "right" },
      { x: 62, y: 77, code: "5", place: "right" },
    ],
  },
  hp3: {
    plate: "arm",
    note: " A pair, level with PC6. One sits radial to the flexor carpi radialis tendon. The other sits ulnar to the flexor carpi ulnaris tendon.",
    dots: [
      { x: 44, y: 74, code: "Radial", place: "left" },
      { x: 62, y: 74, code: "Ulnar", place: "right" },
    ],
  },
  "ex-le1": {
    plate: "hip",
    note: " A pair, 1.5 cun to either side of ST34, just above the knee. This outer-thigh photo shows the lateral site clearly. The medial site is on the front of the thigh, around the corner.",
    dots: [
      { x: 46, y: 80, code: "Lateral", place: "right" },
      { x: 36, y: 80, code: "Medial", place: "left" },
    ],
  },
  hp17: {
    plate: "hip",
    note: " A pair, about 4 cun above the knee. One on the outer thigh, one on the inner thigh. The inner site is placed on the front edge of this outer-thigh photo.",
    dots: [
      { x: 44, y: 76, code: "Lateral", place: "right" },
      { x: 34, y: 74, code: "Medial", place: "left" },
    ],
  },
};

function place(point: Point, loc: string): Spot {
  const fixed = COORD[point.id];
  if (fixed) return fixed;
  if (/sole|plantar/.test(loc) || point.id === "ki1") return { plate: "sole", ...sole(point, loc) };
  if (/on the palm|thenar|between the 2nd and 3rd metacarpal|between the 4th and 5th metacarpal/.test(loc) || point.id === "pc8" || point.id === "ht8" || point.id === "lu10") {
    return { plate: "palm", ...palm(point, loc) };
  }
  if (
    point.region !== "foot" &&
    (point.region === "hand" || /snuffbox|metacarpal/.test(loc) || (/nail corner/.test(loc) && !/toe/.test(loc)))
  ) {
    return /on the palm|thenar/.test(loc) ? { plate: "palm", ...palm(point, loc) } : { plate: "hand", ...hand(point, loc) };
  }
  if (/popliteal/.test(loc)) return { plate: "popliteal", ...popliteal(point, loc) };
  if (/medial malleolus/.test(loc)) return { plate: "ankle-in", ...ankleIn(loc) };
  if (/lateral malleolus/.test(loc) && !/between the tendons of extensor/.test(loc)) return { plate: "ankle-out", ...ankleOut(loc) };
  if (/greater trochanter|glute|sacral hiatus|lateral thigh|superior to the popliteal/.test(loc)) {
    return { plate: "hip", ...hip(point, loc) };
  }
  if (/patella|fibular head|head of the fibula|anterior crest of the tibia|tibial crest|condyle of the tibia/.test(loc)) {
    return { plate: "knee", ...knee(point, loc) };
  }
  if (point.region === "foot") return { plate: "foot", ...foot(point, loc) };
  if (point.region === "hip-leg") return { plate: "knee", ...knee(point, loc) };
  if (/intercostal|mid-axillary/.test(loc)) {
    return { plate: "chest", ...chest(point, loc) };
  }
  if (/posterior hairline|occipital prominence|spinous process of c1/.test(loc)) {
    return { plate: "back", ...upperBack(point, loc) };
  }
  if (/acromion|deltoid|axillary fold|centre of the axilla|center of the axilla|shoulder depression|highest point of the trapezius/.test(loc)) {
    return { plate: "shoulder", ...shoulder(point, loc) };
  }
  if (/scapul|infraspin|suprascapular/.test(loc)) return { plate: "back", ...upperBack(point, loc) };
  if (point.region === "shoulder-arm" || /cubital|forearm|wrist crease|humeral/.test(loc)) {
    return armSpot(point, loc);
  }
  if (/vertex|crown|5 cun posterior to the anterior hairline/.test(loc)) {
    return { plate: "vertex", x: 50, y: 48, extra: CROWN_NOTE };
  }
  if (/occiput|\btemple\b|\btragus\b|\bmastoid\b|auricle|apex of the ear|behind the ear|outer canthus and the eyebrow/.test(loc)) {
    return { plate: "side", ...side(point, loc) };
  }
  if (point.region === "ear") return { plate: "side", ...side(point, loc) };
  if (/sternocleidomastoid|laryngeal|anterior border of the neck/.test(loc) || point.region === "neck") {
    return { plate: "neck", ...neck(point, loc) };
  }
  if (point.region === "chest" || /intercostal|clavicle|suprasternal|sternum|mid-axillary/.test(loc)) {
    return { plate: "chest", ...chest(point, loc) };
  }
  if (point.region === "abdomen" || /umbilicus|pubic|inguinal/.test(loc)) return { plate: "abdomen", ...abdomen(point, loc) };
  if (point.region === "back" || /spinous|sacral|vertebra/.test(loc)) return backSpot(point, loc);
  if (point.region === "head-face") return { plate: "face", ...face(point, loc) };
  return { plate: "face", x: 50, y: 46 };
}

function hand(point: Point, loc: string): { x: number; y: number } {
  const box = { x: [14, 78] as [number, number], y: [14, 94] as [number, number] };
  if (/2nd metacarpal/.test(loc)) return at(34, 46, box);
  if (/snuffbox/.test(loc)) return at(30, 22, box);
  if (/nail/.test(loc)) {
    if (/thumb/.test(loc)) return at(18, 62, box);
    if (/index/.test(loc)) return at(38, 84, box);
    if (/middle/.test(loc)) return at(52, 88, box);
    if (/ring|4th/.test(loc)) return at(64, 82, box);
    return at(74, 72, box);
  }
  if (/5th metacarpal|ulnar border/.test(loc)) return at(70, 58, box);
  if (/wrist/.test(loc)) return at(/ulnar/.test(loc) ? 66 : 32, 18, box);
  if (/web/.test(loc)) return at(36, 72, box);
  if (/metacarpophalangeal|head of the 2nd|head of the 5th/.test(loc)) {
    return at(/5th|ulnar/.test(loc) ? 68 : 42, 68, box);
  }
  return at(34 + (point.order % 5) * 8, 40 + (point.order % 4) * 8, box);
}

function palm(point: Point, loc: string): { x: number; y: number } {
  const box = { x: [22, 76] as [number, number], y: [16, 88] as [number, number] };
  if (/2nd and 3rd/.test(loc) || point.id === "pc8") return at(52, 40, box);
  if (/4th and 5th/.test(loc) || point.id === "ht8") return at(68, 46, box);
  if (/thenar|1st metacarpal/.test(loc)) return at(34, 40, box);
  if (/wrist/.test(loc)) return at(52, 18, box);
  return at(52, 48, box);
}

function armSpot(point: Point, loc: string): Spot {
  const wrist = 80;
  const elbow = 17;
  const cun = (wrist - elbow) / 12;
  const box = { x: [34, 66] as [number, number], y: [12, 84] as [number, number] };
  const proximalWrist = num(loc, /(\d+(?:\.\d+)?) cun proximal to (?:the )?(?:wrist|dorsal wrist)/);
  const proximalPoint = num(loc, /(\d+(?:\.\d+)?) cun proximal to (?:lu9|ht7|pc7|si5|li5)/);
  const distalElbow = num(loc, /(\d+(?:\.\d+)?) cun distal to li11/);
  const proximalElbow = num(loc, /(\d+(?:\.\d+)?) cun proximal to li11/);
  let y = 48;
  let guide: AtlasGuide | undefined;
  if (proximalWrist != null) y = wrist - proximalWrist * cun;
  else if (proximalPoint != null) y = wrist - proximalPoint * cun;
  else if (distalElbow != null) y = elbow + distalElbow * cun;
  else if (proximalElbow != null) y = elbow - proximalElbow * cun;
  else if (/cubital|elbow|epicondyle|olecranon/.test(loc)) y = elbow;
  else if (/wrist/.test(loc)) y = wrist;
  let x = 50;
  if (/radial|thumb side|radius/.test(loc)) x = 40;
  else if (/ulnar|little/.test(loc)) x = 62;
  const yang = point.channelId === "li" || point.channelId === "si" || point.channelId === "sj";
  if (point.channelId === "li") x = 38;
  if (point.channelId === "si") x = 62;
  if (point.channelId === "sj") x = 44;
  const spot = at(x, y, box);
  if (proximalWrist != null || proximalPoint != null) {
    guide = { x1: spot.x, y1: wrist, x2: spot.x, y2: spot.y, text: `${proximalWrist ?? proximalPoint} cun` };
  }
  return {
    plate: "arm",
    ...spot,
    guide,
    extra: yang
      ? " Outer forearm. This photo shows the inner side — keep the same distance from the elbow crease and the wrist, then roll the arm over."
      : undefined,
  };
}

function shoulder(point: Point, loc: string): { x: number; y: number; extra?: string } {
  const box = { x: [24, 78] as [number, number], y: [10, 82] as [number, number] };
  if (/trapezius|du14 and the acromion/.test(loc) || point.id === "gb21") return { ...at(38, 14, box) };
  if (/posterior and inferior to the acromion/.test(loc)) return { ...at(62, 24, box) };
  if (/acromion|shoulder depression/.test(loc)) return { ...at(48, 28, box) };
  if (/posterior axillary/.test(loc)) {
    return { ...at(48, 50, box), extra: " On the back edge of the armpit. This photo shows the front of the shoulder." };
  }
  if (/axill/.test(loc)) {
    const below = num(loc, /(\d+(?:\.\d+)?) cun inferior to the (?:anterior |posterior )?axillary/);
    if (below != null) return { ...at(40 + below * 5, 58 + below * 5, box) };
    return { ...at(36, 56, box), extra: " In the armpit crease. Press the muscle, not the pulse." };
  }
  if (/deltoid/.test(loc)) return { ...at(60, 48, box) };
  const above = num(loc, /(\d+(?:\.\d+)?) cun proximal to li11/);
  if (above != null) return { ...at(52, 70 - above * 6, box) };
  return { ...at(52, 36, box) };
}

function knee(point: Point, loc: string): { x: number; y: number; guide?: AtlasGuide } {
  const box = { x: [34, 66] as [number, number], y: [12, 90] as [number, number] };
  const belowPat = num(loc, /(\d+(?:\.\d+)?) cun below the lower border of the patella/);
  const aboveMal = num(loc, /(\d+(?:\.\d+)?) cun superior to the tip of the (?:medial |lateral )?malleolus/);
  if (belowPat != null) {
    const fingers = /two finger/.test(loc) ? 2 : /finger-breadth/.test(loc) ? 1 : 0;
    const lateral = /lateral|fibula/.test(loc) || fingers > 0;
    const medial = /medial/.test(loc) && !lateral;
    const x = fingers ? 52 : lateral ? 46 : medial ? 64 : 58;
    const spot = at(x, 48 + belowPat * 5.5, box);
    return { ...spot, guide: { x1: 60, y1: 48, x2: spot.x, y2: spot.y, text: `${belowPat} cun` } };
  }
  if (aboveMal != null) {
    const lateral = /lateral|fibula/.test(loc);
    return { ...at(lateral ? 46 : 64, 56 + (16 - aboveMal) * 5.5, box) };
  }
  if (/head of the fibula|fibular head/.test(loc)) return { ...at(42, 56, box) };
  if (/medial condyle|medial end/.test(loc)) return { ...at(64, 52, box) };
  const proximalPat = num(loc, /(\d+(?:\.\d+)?) cun proximal to/);
  if (proximalPat != null && /patella/.test(loc)) {
    const lateral = /superolateral|lateral/.test(loc);
    const medial = /mediosuperior|medial|vastus medialis/.test(loc);
    return { ...at(lateral ? 48 : medial ? 64 : 58, 36 - proximalPat * 5.5, box) };
  }
  if (/lateral to the patellar ligament/.test(loc)) return { ...at(52, 50, box) };
  if (/patella/.test(loc)) return { ...at(60, 40, box) };
  const cun = num(loc, /(\d+(?:\.\d+)?) cun/);
  const down = /inferior|distal|below/.test(loc);
  const up = /superior|proximal|above/.test(loc);
  let y = /calf|gastrocnemius/.test(loc) ? 78 : /iliac|thigh|femur|epicondyle/.test(loc) ? 28 : 50;
  if (cun != null && down) y = 48 + cun * 5.5;
  else if (cun != null && up) y = 42 - cun * 5.5;
  const lateral = /lateral|fibula|fibular/.test(loc);
  const medial = /medial|tibia|achilles/.test(loc);
  const x = /midline/.test(loc) ? 58 : lateral ? 46 : medial ? 64 : 56;
  return { ...at(x + ((point.order % 3) - 1) * 1.5, y, box) };
}

function popliteal(point: Point, loc: string): { x: number; y: number } {
  const box = { x: [30, 72] as [number, number], y: [28, 88] as [number, number] };
  if (/midpoint/.test(loc)) return at(48, 46, box);
  if (/lateral end/.test(loc)) return at(32, 44, box);
  if (/medial/.test(loc)) return at(point.channelId === "lv" ? 62 : 70, 46, box);
  const below = num(loc, /(\d+(?:\.\d+)?) cun (?:inferior|distal|below)/);
  if (below != null) return at(48, 46 + below * 5, box);
  return at(48, 46 + (point.order % 5) * 4, box);
}

function ankleIn(loc: string): { x: number; y: number; guide?: AtlasGuide; extra?: string } {
  const box = { x: [30, 70] as [number, number], y: [16, 84] as [number, number] };
  const up = num(loc, /(\d+(?:\.\d+)?) cun superior to the tip of the medial malleolus/);
  if (/between the tip of the medial malleolus and the achilles/.test(loc)) return { ...at(56, 66, box) };
  if (/3 cun distal to sp9/.test(loc)) return { ...at(44, 24, box) };
  if (up != null) {
    const x = /posterior/.test(loc) ? 52 : /anterior|medial border/.test(loc) ? 38 : 44;
    const spot = at(x, 66 - up * 6, box);
    return { ...spot, guide: { x1: 46, y1: 66, x2: spot.x, y2: spot.y, text: `${up} cun` } };
  }
  if (/posterior and inferior/.test(loc)) return { ...at(54, 74, box) };
  if (/1 cun inferior to ki3/.test(loc)) return { ...at(50, 78, box) };
  if (/distal to the navicular/.test(loc)) return { ...at(36, 74, box) };
  if (/midway between sp5|tibialis anterior/.test(loc)) return { ...at(32, 62, box) };
  if (/distal and inferior to the medial malleolus/.test(loc)) return { ...at(38, 78, box) };
  if (/1 cun inferior to the prominence/.test(loc)) return { ...at(44, 80, box) };
  if (/anterior/.test(loc)) return { ...at(34, 68, box) };
  if (/inferior|distal/.test(loc)) return { ...at(42, 76, box) };
  return { ...at(48, 60, box) };
}

function ankleOut(loc: string): { x: number; y: number; guide?: AtlasGuide } {
  const box = { x: [36, 72] as [number, number], y: [14, 86] as [number, number] };
  const up = num(loc, /(\d+(?:\.\d+)?) cun superior to the tip of the lateral malleolus/);
  if (/achilles/.test(loc) || /midway between the prominence of the lateral malleolus/.test(loc)) return { ...at(52, 62, box) };
  if (/anterior and inferior/.test(loc)) return { ...at(46, 72, box) };
  if (/posterior and inferior/.test(loc)) return { ...at(50, 76, box) };
  if (/directly inferior/.test(loc)) return { ...at(60, 74, box) };
  if (up != null) {
    const x = /anterior border/.test(loc) ? 42 : /posterior/.test(loc) ? 56 : 48;
    const spot = at(x, 62 - up * 6.2, box);
    return { ...spot, guide: { x1: 60, y1: 62, x2: spot.x, y2: spot.y, text: `${up} cun` } };
  }
  return { ...at(52, 64, box) };
}

function foot(point: Point, loc: string): { x: number; y: number } {
  const box = { x: [14, 70] as [number, number], y: [12, 92] as [number, number] };
  if (/1st and 2nd metatarsal|junction of the 1st/.test(loc) || point.id === "lv3") return at(34, 58, box);
  if (/nail/.test(loc)) {
    if (/2nd/.test(loc)) return at(32, 90, box);
    if (/3rd/.test(loc)) return at(44, 90, box);
    if (/4th/.test(loc)) return at(54, 86, box);
    if (/5th|little/.test(loc)) return at(64, 80, box);
    return at(16, 86, box);
  }
  if (/web/.test(loc)) return at(30, 76, box);
  if (/5th metatarsal|4th metatarsal/.test(loc)) return at(58, 52, box);
  if (/metatarsal/.test(loc)) return at(36, 52, box);
  if (/extensor|ankle crease|dorsum of the foot.*ankle|level with the lateral malleolus/.test(loc)) return at(48, 16, box);
  return at(40, 48, box);
}

function sole(point: Point, loc: string): { x: number; y: number } {
  if (/anterior|depression|ki1/.test(loc) || point.id === "ki1") return at(46, 32);
  if (/heel/.test(loc)) return at(50, 78);
  return at(48, 40);
}

function face(point: Point, loc: string): { x: number; y: number } {
  if (/glabella|between the eyebrows|yintang/.test(loc) || point.id === "yintang") return at(50, 42);
  if (/inner canthus/.test(loc)) return at(58, 48);
  if (/outer canthus/.test(loc)) return at(72, 48);
  if (/eyebrow/.test(loc)) return at(64, 36);
  if (/ala nasi|nostril|nasolabial/.test(loc)) return at(58, 59);
  if (/infraorbital|pupil/.test(loc)) return at(64, /ala|nostril/.test(loc) ? 58 : 54);
  if (/philtrum/.test(loc)) return at(50, 64);
  if (/mentolabial|chin/.test(loc)) return at(50, 74);
  if (/corner of the mouth/.test(loc)) return at(62, 68);
  if (/hairline/.test(loc)) return at(/midline/.test(loc) ? 50 : 32, 22);
  if (/mandible|masseter/.test(loc)) return at(74, 70);
  if (/forehead/.test(loc)) return at(50, 30);
  return at(50 + ((point.order % 3) - 1) * 8, 36 + (point.order % 4) * 6);
}

function side(point: Point, loc: string): { x: number; y: number; extra?: string } {
  if (/vertex|crown|5 cun posterior to the anterior hairline/.test(loc) || point.id === "du20" || point.id === "sishencong") {
    return { ...at(50, 44), extra: " On the crown. Use the superior view: midline, on the line between the ear apices." };
  }
  if (/temple|outer canthus and the eyebrow|taiyang/.test(loc) || point.id === "taiyang") return { ...at(22, 42) };
  if (/tragus|condyle|supratragic|intertragic/.test(loc)) return { ...at(48, 54) };
  if (/behind the ear|earlobe/.test(loc)) return { ...at(58, 68) };
  if (/\bmastoid\b/.test(loc)) return { ...at(68, 60) };
  if (/occiput|skull/.test(loc) || point.id === "gb20") {
    return { ...at(64, 74), extra: " In the hollow under the occiput. Hair may cover the exact spot." };
  }
  if (/apex of the ear/.test(loc)) return { ...at(58, 46) };
  return { ...at(50, 56) };
}

function neck(point: Point, loc: string): { x: number; y: number; extra?: string } {
  if (/occiput|c7|base of the neck/.test(loc)) return { ...at(62, 78), extra: " At the base of the skull, beside the midline." };
  if (/posterior border/.test(loc)) return { ...at(68, 48) };
  if (/laryngeal|anterior border of the sternocleidomastoid|two heads of the sternocleidomastoid/.test(loc)) return { ...at(56, 54) };
  if (/suprasternal/.test(loc)) return { ...at(58, 86) };
  if (/mandible|jaw/.test(loc)) return { ...at(30, 34) };
  return { ...at(point.channelId === "du" ? 62 : 54, 50) };
}

function abdomen(point: Point, loc: string): { x: number; y: number; guide?: AtlasGuide; extra?: string } {
  const navel = { x: 51, y: 52.5 };
  const cunV = 4.5;
  const cunH = 6.2;
  if (/centre of the umbilicus|center of the umbilicus/.test(loc) || point.id === "ren8") {
    return { x: navel.x, y: navel.y };
  }
  let y = navel.y;
  let guide: AtlasGuide | undefined;
  const up = num(loc, /(\d+(?:\.\d+)?) cun superior to the umbilicus/);
  const down = num(loc, /(\d+(?:\.\d+)?) cun inferior to the umbilicus/);
  if (up != null) y = navel.y - up * cunV;
  if (down != null) y = navel.y + down * cunV;
  if (/lateral to ren2/.test(loc)) y = navel.y + 5 * cunV;
  if (/lateral to ren3/.test(loc)) y = navel.y + 4 * cunV;
  if (/lateral to ren4/.test(loc)) y = navel.y + 3 * cunV;
  const lat = num(loc, /(\d+(?:\.\d+)?) cun lateral/) ?? (/lateral to ren[234]/.test(loc) ? 3 : null);
  const midline = /midline/.test(loc) && lat == null;
  const x = midline ? navel.x : navel.x + (lat ?? 2) * cunH;
  let extra: string | undefined;
  if (/pubic|inguinal|groin|symphysis/.test(loc)) {
    y = 73;
    extra = " Near the waistband. The clothing covers the pubic bone and groin, so the dot stays on the lower abdomen above the shorts.";
  } else if (y > 73) {
    y = 73;
    extra = " Near the waistband. The clothing covers the pubic bone and groin, so the dot stays on the lower abdomen above the shorts.";
  }
  const spot = at(x, y, { x: [28, 78], y: [16, 74] });
  if ((up != null || down != null) && midline) {
    guide = { x1: navel.x, y1: navel.y, x2: spot.x, y2: spot.y, text: `${up ?? down} cun` };
  }
  return { ...spot, guide, extra };
}

function chest(point: Point, loc: string): { x: number; y: number; extra?: string } {
  const space = num(loc, /(\d+)(?:st|nd|rd|th) intercostal/);
  const lat = num(loc, /(\d+(?:\.\d+)?) cun lateral/);
  let y = 68;
  let extra: string | undefined;
  if (/suprasternal/.test(loc) || point.id === "ren22") y = 42;
  else if (/clavicle/.test(loc) && space == null) y = 52;
  else if (space != null) {
    y = 54 + space * 8;
    if (space >= 4 || /mid-axillary|12th rib|free end/.test(loc)) {
      y = Math.min(y, 86);
      extra = " Count the rib spaces down from the collarbone. This photo stops at the upper chest, above the breasts.";
    }
  }
  const midline = /midline|sternum/.test(loc) && lat == null;
  const x = midline ? 50 : 50 + (lat ?? 4) * 5.2;
  return { ...at(x, y, { x: [18, 84], y: [36, 88] }), extra };
}

const UPPER_BONE: Record<string, number> = {
  c7: 16,
  t1: 22,
  t2: 28,
  t3: 34,
  t4: 40,
  t5: 46,
  t6: 52,
  t7: 58,
  t8: 64,
};

const LOWER_BONE: Record<string, number> = {
  t9: 20,
  t10: 23,
  t11: 26,
  t12: 30,
  l1: 34,
  l2: 38,
  l3: 42,
  l4: 46,
  l5: 50,
};

const SACRAL_Y: Record<string, number> = { "1": 53, "2": 56, "3": 58, "4": 60 };

function backSpot(point: Point, loc: string): Spot {
  const bone = loc.match(/\b(c7|t\d+|l\d+)\b/)?.[1];
  const sacral = /sacral|coccyx/.test(loc);
  const lowBone = bone != null && (bone.startsWith("l") || ["t9", "t10", "t11", "t12"].includes(bone));
  if (lowBone || sacral) return { plate: "low-back", ...lowBack(point, loc, bone, sacral) };
  return { plate: "back", ...upperBack(point, loc) };
}

function lateralX(loc: string, point: Point, midlineX: number) {
  const lat = num(loc, /(\d+(?:\.\d+)?) cun lateral/);
  if (/half a thumb/.test(loc)) return midlineX + 8;
  if (point.channelId === "du" || (/midline/.test(loc) && lat == null)) return midlineX;
  if (lat != null) return midlineX + Math.min(lat * 7, 24);
  if (/scapul/.test(loc)) return midlineX + 20;
  return midlineX + 10;
}

function upperBack(point: Point, loc: string): { x: number; y: number; extra?: string } {
  if (/posterior hairline|occipital prominence|spinous process of c1/.test(loc)) {
    const lat = num(loc, /(\d+(?:\.\d+)?) cun lateral/);
    const y = /occipital prominence/.test(loc) ? 12 : /c1|0\.5 cun/.test(loc) ? 18 : 15;
    return {
      ...at(50 + (lat ?? 0) * 6, y, { x: [40, 72], y: [10, 24] }),
      extra: " At the base of the skull. The photo shows the nape; count from the midline.",
    };
  }
  const bone = loc.match(/\b(c7|t\d+|l\d+)\b/)?.[1];
  let y = bone ? (UPPER_BONE[bone] ?? 40) : 36;
  let extra: string | undefined;
  if (bone && !(bone in UPPER_BONE)) {
    y = 64;
    extra = " Lower on the back than this crop. Count down from the big knob at the base of the neck.";
  }
  if (/scapul|infraspin|suprascapular/.test(loc)) {
    if (/inferior to the scapular spine/.test(loc)) y = 38;
    else if (/centre of the suprascapular|center of the suprascapular/.test(loc)) y = 28;
    else if (/medial end of the suprascapular/.test(loc)) y = 24;
    else if (/clavicle and the spine/.test(loc)) y = 22;
    else y = /inferior angle/.test(loc) ? 58 : /spine|suprascapular/.test(loc) ? 32 : 44;
  }
  const x = lateralX(loc, point, 50);
  return { ...at(x, y, { x: [36, 78], y: [12, 66] }), extra };
}

function lowBack(point: Point, loc: string, bone: string | undefined, sacral: boolean): { x: number; y: number; extra?: string } {
  const foramen = loc.match(/(\d)(?:st|nd|rd|th) sacral foramen/);
  let y = bone ? (LOWER_BONE[bone] ?? 48) : 48;
  if (foramen) y = SACRAL_Y[foramen[1]] ?? 56;
  let extra: string | undefined;
  if (/coccyx/.test(loc)) {
    y = 60;
    extra = " On the sacrum, at the top of the shorts. The clothing covers the cleft. Count the sacral holes down from the waist.";
  } else if (sacral) {
    extra = " On the sacrum, above the waistband. Count the sacral holes down from the waist.";
  }
  let x = lateralX(loc, point, 48);
  if (foramen && !/cun lateral/.test(loc)) x = 53;
  if (/12th rib|free end of the 12th/.test(loc)) return { ...at(76, 28, { x: [32, 82], y: [12, 72] }) };
  return { ...at(x, y, { x: [32, 80], y: [18, 62] }), extra };
}

function hip(point: Point, loc: string): { x: number; y: number; extra?: string } {
  const above = num(loc, /(\d+(?:\.\d+)?) cun superior to the popliteal/);
  if (above != null) return { ...at(42, 88 - above * 5, { x: [28, 62], y: [36, 88] }) };
  if (/greater trochanter|glute|sacral hiatus/.test(loc) || point.id === "gb30") {
    return {
      ...at(36, 46, { x: [28, 58], y: [36, 70] }),
      extra: " In the hip muscle. The shorts cover the buttock; find the bony hip at the side, then move back toward the tailbone.",
    };
  }
  if (/iliac/.test(loc)) {
    return {
      ...at(40, 42),
      extra: " At the front of the hip bone, just above the waistband.",
    };
  }
  return { ...at(40, 60, { x: [28, 62], y: [40, 86] }) };
}

/** Points that share a coordinate stay stacked. Fanning them would move a correct mark off the landmark. */
function nudgeShared(_point: Point, _plate: string, x: number, y: number) {
  return { x, y };
}

function labelsFor(plate: string, x: number, y: number, extra?: AtlasLabel[]) {
  const pool = [...(extra ?? []), ...(PLATE_LABELS[plate] ?? [])];
  const kept: AtlasLabel[] = [];
  for (const label of pool) {
    const nearDot = Math.hypot(label.x - x, label.y - y) < 12;
    const nearOther = kept.some((item) => Math.hypot(item.x - label.x, item.y - label.y) < 14);
    if (!nearDot && !nearOther) kept.push(label);
    if (kept.length >= 3) break;
  }
  return kept;
}

export function photoMark(point: Point): PhotoMark {
  const hidden = HIDDEN[point.id];
  if (hidden || /centre of the nipple|center of the nipple/.test(point.location) || /perineum/.test(point.location)) {
    return {
      plate: "",
      x: 50,
      y: 50,
      labels: [],
      note: hidden ?? "No photo is shown for this intimate landmark.",
      hidden: hidden ?? "No photo is shown for this intimate landmark.",
    };
  }
  if (/coccyx and the anus/.test(point.location)) {
    return { plate: "", x: 50, y: 50, labels: [], note: HIDDEN.du1, hidden: HIDDEN.du1 };
  }
  const spot = place(point, point.location.toLowerCase());
  const nudged = nudgeShared(point, spot.plate, spot.x, spot.y);
  const group = GROUP_FIG[point.id];
  const plate = group?.plate ?? spot.plate;
  const dots = group?.dots;
  const x = dots?.length ? dots[Math.floor(dots.length / 2)].x : nudged.x;
  const y = dots?.length ? dots[Math.floor(dots.length / 2)].y : nudged.y;
  const note = NOTE + (group?.note ?? spot.extra ?? "");
  return {
    plate,
    x,
    y,
    labels: labelsFor(plate, x, y, spot.labels),
    guide: group?.guide ?? spot.guide,
    dots,
    note,
  };
}

const PATH_NOTE =
  "Pathway in classical order, drawn on a clothed figure. The line continues under clothing. It is a map, not a measuring tool. Tap a dot, then use the finding steps.";

/** Percent routes on the clothed standing photos. Person's left is the right side of the picture. */
export function pathwayFor(channelId: string): Pathway | null {
  const front: Record<string, Array<[number, number]>> = {
    lu: [
      [60, 25],
      [64, 31],
      [66, 37],
      [66, 42],
      [65, 48],
      [67, 53],
    ],
    li: [
      [66, 53],
      [65, 47],
      [66, 40],
      [67, 32],
      [67, 24],
      [60, 18],
      [55, 12],
    ],
    st: [
      [55, 11],
      [57, 16],
      [59, 24],
      [60, 34],
      [59, 44],
      [60, 58],
      [60, 70],
      [60, 82],
      [60, 90],
    ],
    sp: [
      [58, 90],
      [58, 80],
      [57, 68],
      [56, 54],
      [57, 40],
      [60, 28],
    ],
    ht: [
      [62, 32],
      [64, 40],
      [65, 48],
      [64, 53],
    ],
    ki: [
      [58, 89],
      [57, 76],
      [56, 60],
      [55, 44],
      [57, 32],
    ],
    pc: [
      [58, 33],
      [64, 40],
      [65, 48],
      [66, 53],
    ],
    lv: [
      [58, 90],
      [57, 74],
      [55, 52],
      [56, 34],
    ],
    ren: [
      [50, 15],
      [50, 22],
      [50, 32],
      [50, 42],
      [50, 50],
    ],
    gb: [
      [57, 11],
      [66, 21],
      [63, 32],
      [62, 44],
      [62, 56],
      [63, 68],
      [63, 80],
      [62, 90],
    ],
  };
  const back: Record<string, Array<[number, number]>> = {
    bl: [
      [56, 8],
      [57, 16],
      [58, 28],
      [58, 42],
      [58, 54],
      [60, 66],
      [60, 78],
      [60, 88],
    ],
    du: [
      [50, 7],
      [50, 16],
      [50, 30],
      [50, 44],
      [50, 56],
    ],
    si: [
      [64, 53],
      [65, 46],
      [66, 38],
      [63, 28],
      [58, 18],
      [56, 13],
    ],
    sj: [
      [64, 53],
      [65, 44],
      [66, 36],
      [62, 26],
      [57, 14],
    ],
  };
  if (front[channelId]) return { plate: "body-front", route: front[channelId], note: PATH_NOTE };
  if (back[channelId]) return { plate: "body-back", route: back[channelId], note: PATH_NOTE + " Foot points on this view stop at the shoe." };
  return null;
}
