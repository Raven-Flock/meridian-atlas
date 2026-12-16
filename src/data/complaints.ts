/** Common study complaints. Primary and supporting points are teaching associations, not a protocol. */
export type Complaint = {
  id: string;
  title: string;
  plain: string;
  primary: string[];
  support: string[];
};

export const COMPLAINTS: Complaint[] = [
  {
    id: "tension-headache",
    title: "Tension headache",
    plain: "A tight band at the temples or the base of the skull. Sudden, severe, or one-sided headaches need medical care, not a chart.",
    primary: ["gb20", "li4", "du20"],
    support: ["taiyang", "yintang", "bl10"],
  },
  {
    id: "neck-shoulder",
    title: "Neck and shoulder tightness",
    plain: "Desk neck and a high trapezius. GB21 is a lung-risk and pregnancy-caution point — learn it, do not needle it from a page.",
    primary: ["gb20", "gb21", "si3"],
    support: ["bl10", "jianqian", "si11"],
  },
  {
    id: "nausea",
    title: "Nausea",
    plain: "The wrist point people already know. Persistent vomiting, blood, or pregnancy sickness belongs with a clinician.",
    primary: ["pc6", "st36"],
    support: ["ren12", "st25"],
  },
  {
    id: "digestion",
    title: "Heavy digestion",
    plain: "Bloating and a slow middle. Not a work-up for weight loss, blood in the stool, or ongoing pain.",
    primary: ["st36", "ren12", "sp6"],
    support: ["st25", "pc6", "bl20"],
  },
  {
    id: "low-back",
    title: "Low-back ache",
    plain: "A mechanical ache students look up. Numbness, weakness, or pain after a fall needs a clinician.",
    primary: ["bl23", "bl40", "du3"],
    support: ["bl25", "bl32", "yaoyan"],
  },
  {
    id: "sleep",
    title: "Restless sleep",
    plain: "A busy mind at night. Not a treatment for depression, apnea, or unsafe drowsiness.",
    primary: ["ht7", "anmian", "du20"],
    support: ["sp6", "yintang", "pc6"],
  },
  {
    id: "cold",
    title: "The start of a cold",
    plain: "A scratchy throat and a stiff nape. Fever, chest pain, or trouble breathing is medical care.",
    primary: ["lu7", "li4", "gb20"],
    support: ["bl12", "li20", "du14"],
  },
  {
    id: "sinus",
    title: "Stuffy nose",
    plain: "Textbook face points for a blocked nose. Not a cure for infection.",
    primary: ["li20", "bitong", "yintang"],
    support: ["li4", "gb20"],
  },
  {
    id: "period",
    title: "Period discomfort",
    plain: "Classical spleen and conception points. SP6 and CV4 are pregnancy cautions. Severe pain or bleeding needs care.",
    primary: ["sp6", "ren4", "sp8"],
    support: ["lv3", "bl32", "st36"],
  },
  {
    id: "stress",
    title: "A tight chest and a busy mind",
    plain: "Calming points in the teaching set. Chest pain that is new or crushing is an emergency, not a point.",
    primary: ["pc6", "ht7", "yintang"],
    support: ["ren17", "du20", "lv3"],
  },
  {
    id: "knee",
    title: "Knee ache",
    plain: "Local eyes of the knee and the command point of the leg. Swelling after injury needs an exam.",
    primary: ["st35", "ex-le4", "st36"],
    support: ["gb34", "heding", "sp9"],
  },
  {
    id: "ear",
    title: "Ear fullness",
    plain: "Local gate points around the ear. Sudden hearing loss is urgent medical care.",
    primary: ["sj21", "si19", "gb2"],
    support: ["sj17", "sj5", "gb20"],
  },
];
