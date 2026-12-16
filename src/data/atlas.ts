/** Display codes follow the acupuntura.com atlas. Stored codes stay stable for links. */
const TO_ATLAS: [RegExp, string][] = [
  [/^SJ/i, "TE"],
  [/^LV/i, "LR"],
  [/^Ren/i, "CV"],
  [/^Du/i, "GV"],
];

export function atlasCode(code: string) {
  for (const [pattern, prefix] of TO_ATLAS) {
    if (pattern.test(code)) return prefix + code.replace(pattern, "");
  }
  return code;
}

export function codeAliases(code: string) {
  const atlas = atlasCode(code);
  const legacy = code;
  const extra = new Set<string>([atlas, legacy, atlas.toLowerCase(), legacy.toLowerCase()]);
  if (atlas.startsWith("TE")) extra.add("SJ" + atlas.slice(2));
  if (atlas.startsWith("LR")) extra.add("LV" + atlas.slice(2));
  if (atlas.startsWith("CV")) {
    extra.add("Ren" + atlas.slice(2));
    extra.add("REN" + atlas.slice(2));
  }
  if (atlas.startsWith("GV")) {
    extra.add("Du" + atlas.slice(2));
    extra.add("DU" + atlas.slice(2));
  }
  return [...extra];
}

export const CHANNEL_CODE_ALIASES: Record<string, string> = {
  sj: "TE Triple Energizer Sanjiao",
  lv: "LR Liver",
  ren: "CV Conception Ren Mai",
  du: "GV Governing Du Mai",
};
