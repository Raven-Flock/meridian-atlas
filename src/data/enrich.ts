import { atlasCode } from "./atlas";
import { CLASSICAL_NOTES } from "./classical-notes";
import type { CautionFlag, Point, StandardId } from "./types";

const PNEUMO = new Set([
  "lu1", "lu2", "st12", "st13", "st14", "st15", "st16", "st18",
  "sp17", "sp18", "sp19", "sp20", "sp21", "ki22", "ki23", "ki24", "ki25", "ki26", "ki27",
  "gb21", "gb22", "gb23", "gb24", "pc1", "ht1", "bl11", "bl12", "bl13", "bl41", "bl42", "bl43", "bl44", "bl45", "bl46",
  "si14", "si15", "sj15",
]);

const ARTERY = new Set(["st9", "st10", "st30", "st42", "lu9", "ht1", "sp12", "lv12", "li18", "sj22"]);
const EYE = new Set(["bl1", "st1", "qiuhou"]);
const MEDULLA = new Set(["du15", "du16"]);
const FONTANELLE = new Set(["du22"]);
const PERINEUM = new Set(["ren1", "du1"]);
const LANDMARK = new Set(["st17"]);

type Patch = Partial<Point> & { flags?: CautionFlag[] };

/** Depths, angles, and cautions aligned to the acupuntura.com atlas where the old chart disagreed. */
const PATCHES: Record<string, Patch> = {
  st36: {
    location: "On the anterior leg, 3 cun below ST35, one middle-finger breadth lateral to the anterior crest of the tibia.",
    needleDepth: "Atlas chart: 0.5–1 cun (about 11–22 mm). The anterior tibial vessels lie deep. This is a textbook window, not a depth to copy at home.",
    needleAngle: "Perpendicular (90°), into tibialis anterior.",
    studies: 354,
    evidence: "The acupuntura.com library index counted 354 studies citing ST36 (strong 77, moderate 221 in that index). Often studied beside SP6, LI4, and PC6. Research indexing, not a prescription.",
    flags: ["artery"],
  },
  li4: {
    location: "On the radial side of the hand, between the first and second metacarpals, closer to the second, about at its midpoint — the bulge of the muscle when thumb and index pinch.",
    needleDepth: "Atlas chart: perpendicular 0.5–1 cun. Strictly contraindicated in pregnancy in that atlas (may promote labor).",
    needleAngle: "Perpendicular, toward the second metacarpal, not toward the web edge.",
    safety: "pregnancy",
    flags: ["pregnancy"],
    evidence: "Indexed with a large clinical literature, including headache and face studies. The atlas marks pregnancy as a strict contraindication. Not a self-treatment instruction.",
  },
  sp6: {
    location: "On the medial leg, 3 cun above the prominence of the medial malleolus, in the depression near the posterior border of the medial tibial crest.",
    needleDepth: "Atlas chart: 0.5–1 cun, perpendicular. Contraindicated in pregnancy in that atlas (described as strongly promoting labor).",
    needleAngle: "Perpendicular, just posterior to the tibial border.",
    safety: "pregnancy",
    flags: ["pregnancy"],
    evidence: "Three-yin crossing. The atlas treats pregnancy as a contraindication for needling and for home acupressure. Educational only.",
  },
  pc6: {
    location: "On the palmar forearm, 2 cun proximal to the wrist crease, between the tendons of palmaris longus and flexor carpi radialis.",
    needleDepth: "Atlas chart: 0.5–1 cun, perpendicular, between the tendons. The median nerve is the limit.",
    needleAngle: "Perpendicular, between the tendons. Stop at an electric sensation.",
    evidence: "The point most often named in nausea research, including wrist-band studies. A library count is not a dose.",
  },
  gb20: {
    needleAngle: "Toward the tip of the nose, slightly inferior — never upward toward the foramen magnum.",
  },
  gb21: {
    location: "On the shoulder, at the midpoint of the line from the spinous process of C7 (GV14) to the lateral end of the acromion, at the high point of the trapezius.",
    needleDepth: "Atlas chart: 0.3–0.5 cun (about 7–11 mm). The lung apex is directly beneath. High risk of pneumothorax if the needle is deep, especially in a thin person.",
    needleAngle: "Perpendicular into the trapezius muscle, never deep toward the chest.",
    safety: "pregnancy",
    flags: ["pneumothorax", "pregnancy"],
    studies: 27,
    evidence: "The atlas library counted 27 studies citing GB21, and lists it in neck and myofascial protocols. It also marks pregnancy as a contraindication because the point is taught as strongly descending.",
  },
  st9: {
    location: "On the anterior neck, level with the laryngeal prominence, 1.5 cun lateral to the midline, on the anterior border of the sternocleidomastoid.",
    needleDepth: "Atlas chart: 0.3–0.4 cun, perpendicular, between the thyroid cartilage and the artery after the pulse is held laterally. Deep insertion can enter the carotid artery or the internal jugular vein.",
    needleAngle: "Perpendicular and shallow, strictly off the carotid pulse. No strong stimulation.",
    safety: "caution",
    flags: ["artery"],
    nearby: "High-danger neck point. The carotid bifurcation and internal jugular vein are here. Do not press the pulse. Not a home needle.",
  },
  bl1: {
    location: "0.1 cun superior and medial to the inner canthus, in the depression where a glasses temple tends to rest.",
    needleDepth: "Specialist orbital point. Charts list a very shallow insertion along the orbital wall. Lifting, thrusting, and rotation are prohibited in the atlas. Moxa is contraindicated. Press firmly after any clinical needle to limit a hematoma.",
    needleAngle: "Very slowly along the orbital wall. Never toward the globe. No moxa.",
    safety: "caution",
    flags: ["eye"],
    nearby: "The eye and the angular vessels are the risk. This page is for recognition, not practice.",
  },
  du15: {
    location: "On the posterior midline of the nape, in the depression above the spinous process of C2 (about 0.5 cun within the posterior hairline, 0.5 cun below GV16).",
    needleDepth: "Atlas chart: 0.5–1 cun, perpendicular, directed toward the lower jaw only. Deep insertion or any upward angle is forbidden: the medulla lies deep to the point.",
    needleAngle: "Perpendicular, strictly toward the lower jaw. The forbidden direction is upward.",
    safety: "caution",
    flags: ["medulla"],
    nearby: "Critical high-risk point. Do not press deeply. Experienced clinicians only, and not from this page.",
  },
  du16: {
    location: "On the posterior neck, directly below the external occipital protuberance, in the depression between the trapezius muscles, on the midline.",
    needleDepth: "Atlas chart: 0.5–1 cun, perpendicular, directed strictly toward the lower jaw. Deep or upward needling can reach the cisterna magna and the medulla.",
    needleAngle: "Perpendicular, toward the lower jaw. Never superior.",
    safety: "caution",
    flags: ["medulla"],
    nearby: "Critical high-risk point under the skull. Do not press it. Not a self-care site.",
  },
  ren4: {
    location: "On the anterior midline, 3 cun below the umbilicus.",
    needleDepth: "Atlas chart: 0.5–1 cun (about 11–22 mm), perpendicular, after the bladder is emptied. Contraindicated in pregnancy.",
    needleAngle: "Perpendicular, on the midline, only with an empty bladder.",
    safety: "pregnancy",
    flags: ["pregnancy"],
    studies: 67,
    evidence: "Front-mu of the Small Intestine and a classical source-qi point. The atlas library counted 67 studies citing CV4, and marks pregnancy as a contraindication for needling and for home acupressure.",
  },
  ren17: {
    location: "On the anterior midline, on the sternum, level with the fourth intercostal space (the midpoint between the nipples in men).",
    needleDepth: "Atlas chart: transverse (subcutaneous) only, 0.3–0.5 cun, up or down along the sternum. A thin sternum can allow a deep needle to reach the heart or the pleura.",
    needleAngle: "Transverse, superior or inferior, under the skin on bone. Never perpendicular into the sternum.",
    safety: "caution",
    flags: ["pneumothorax"],
    nearby: "Influential point of qi. Bone is the backstop, but the bone can be thin. Not a deep point.",
  },
  du20: {
    location: "At the vertex, on the midline, 5 cun posterior to the anterior hairline (7 cun above the posterior hairline), where the midline meets the line joining the ear apices.",
    needleDepth: "Atlas chart: transverse under the scalp, 0.5–0.8 cun, anterior or posterior. Not into the skull. Contraindicated over an open fontanelle.",
    needleAngle: "Transverse, along the midline, under the scalp.",
    flags: ["fontanelle"],
    evidence: "Often indexed with ST36, LI4, and PC6 in clinical libraries. Transverse scalp needling is a clinic technique, not a home method.",
  },
  st17: {
    safety: "caution",
    flags: ["landmark"],
    needleDepth: "Not needled. The nipple is a landmark for measuring the chest.",
    needleAngle: "None. Do not needle or press the nipple.",
    standard: "classical",
  },
  anmian: {
    standard: "nonstandard",
    evidence: "Anmian is a widely taught extra point and is not one of the 48 WHO standardized extras. Kept because clinics still use the name.",
  },
  jianqian: {
    standard: "nonstandard",
    evidence: "Jianqian (also Jianneiling) is a useful shoulder extra and is not one of the 48 WHO standardized extras. Kept and marked non-standard.",
  },
};

function uniq(flags: CautionFlag[]) {
  return [...new Set(flags)];
}

function inferFlags(point: Point): CautionFlag[] {
  const flags = new Set<CautionFlag>(point.flags ?? []);
  if (PNEUMO.has(point.id)) flags.add("pneumothorax");
  if (ARTERY.has(point.id)) flags.add("artery");
  if (EYE.has(point.id)) flags.add("eye");
  if (MEDULLA.has(point.id)) flags.add("medulla");
  if (FONTANELLE.has(point.id)) flags.add("fontanelle");
  if (PERINEUM.has(point.id)) flags.add("perineum");
  if (LANDMARK.has(point.id)) flags.add("landmark");
  if (point.safety === "pregnancy") flags.add("pregnancy");
  return uniq([...flags]);
}

function inferStandard(point: Point): StandardId {
  if (point.standard) return point.standard;
  if (point.channelId === "hong") return "hong";
  if (point.channelId === "extra" || point.kinds.includes("extra")) return "who-extra";
  return "classical";
}

const PLACEHOLDER = /classical numbering|does not add a special treatment claim/;

export function enrichPoint(point: Point): Point {
  const note = CLASSICAL_NOTES[point.code];
  const patch = PATCHES[point.id];
  let next: Point = { ...point };
  if (note) {
    if (PLACEHOLDER.test(next.actions)) {
      const code = atlasCode(next.code);
      next.actions = `${next.pinyin} (${code}). ${note.focus} Classical teaching language for study — not a treatment instruction.`;
      next.summary = `${code} ${next.pinyin}. ${note.focus.split(". ")[0]}.`;
    }
    if (next.symptoms.length === 0) next.symptoms = note.symptoms;
    if (next.kinds.length === 0 && note.kinds.length) next.kinds = note.kinds;
    if (next.roles.length === 0 && note.roles.length) next.roles = note.roles;
  }
  if (patch) next = { ...next, ...patch, flags: uniq([...(next.flags ?? []), ...(patch.flags ?? [])]) };
  next.flags = inferFlags(next);
  next.standard = inferStandard(next);
  if (next.symptoms.length === 0) next.symptoms = ["pain"];
  return next;
}

export function enrichPoints(points: Point[]) {
  return points.map(enrichPoint);
}
