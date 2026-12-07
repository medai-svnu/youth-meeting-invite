/**
 * Dynamic invitation profile: URL → parameters → typed state.
 * The g parameter is the sole source of gendered wording.
 */
export type InviteGender = "female" | "male" | "neutral";

type InvitationCopy = {
  personalInvitation: string;
  hook: string;
  ready: string;
  openStamp: string;
  openingHeadline: (name: string) => string;
  openingBody: string;
  noteLabel: string;
  personalNote: string;
  programHeadline: string;
  reactionHint: string;
  shareText: string;
  shareButton: string;
  copiedLink: string;
  finalWait: string;
  finalLead: string;
  finalStrong: string;
  attendanceButton: string;
  arrival: string;
  celebration: string;
  secretTitle: string;
  lateMessage: string;
};

export type Scripture = { text: string; reference: string };

export type InviteProfile = {
  name: string;
  gender: InviteGender;
  isFemale: boolean;
  isMale: boolean;
  extras: Record<string, string>;
  copy: InvitationCopy;
};

export const THEOTOKOS_SCRIPTURES: Scripture[] = [
  { text: "سَلَامٌ لَكِ أَيَّتُهَا الْمُنْعَمُ عَلَيْهَا! اَلرَّبُّ مَعَكِ. مُبَارَكَةٌ أَنْتِ فِي النِّسَاءِ", reference: "لوقا ١: ٢٨" },
  { text: "هُوَذَا أَنَا أَمَةُ الرَّبِّ. لِيَكُنْ لِي كَقَوْلِكَ", reference: "لوقا ١: ٣٨" },
  { text: "مُبَارَكَةٌ أَنْتِ فِي النِّسَاءِ وَمُبَارَكَةٌ هِيَ ثَمَرَةُ بَطْنِكِ!", reference: "لوقا ١: ٤٢" },
  { text: "لأَنَّهُ نَظَرَ إِلَى اتِّضَاعِ أَمَتِهِ. فَهُوَذَا مُنْذُ الآنَ جَمِيعُ الأَجْيَالِ تُطَوِّبُنِي", reference: "لوقا ١: ٤٨" },
  { text: "مَهْمَا قَالَ لَكُمْ فَافْعَلُوهُ", reference: "يوحنا ٢: ٥" },
];

const makeCopy = (gender: InviteGender): InvitationCopy => {
  const female = gender === "female";
  const neutral = gender === "neutral";
  const address = neutral ? "مدعو/ة" : female ? "مدعوة" : "مدعو";
  return {
    personalInvitation: `دعوة ${address} إلى اجتماع «ليكن لي كقولك»`,
    hook: "مكانك معانا يوم الأربعاء",
    ready: "الأربعاء ٩ ديسمبر ٢٠٢٦ · الساعة ٧ مساءً",
    openStamp: female ? "افتحي الدعوة" : "افتح الدعوة",
    openingHeadline: (name) => `دعوة ${name} إلى اجتماع «ليكن لي كقولك»`,
    openingBody: "اجتماع «ليكن لي كقولك» عن السيدة العذراء مريم.",
    noteLabel: "موعد الاجتماع",
    personalNote: "الأربعاء ٩ ديسمبر ٢٠٢٦ · الساعة ٧ مساءً",
    programHeadline: "آيات عن السيدة العذراء مريم",
    reactionHint: "",
    shareText: `دعوة ${namePlaceholder(gender)} إلى اجتماع «ليكن لي كقولك» يوم الأربعاء ٩ ديسمبر ٢٠٢٦ الساعة ٧ مساءً.`,
    shareButton: "مشاركة الدعوة",
    copiedLink: "تم نسخ الرابط.",
    finalWait: "الساعة ٧ مساءً",
    finalLead: "ليكن لي كقولك",
    finalStrong: "الأربعاء ٩ ديسمبر ٢٠٢٦",
    attendanceButton: female ? "أكدي الحضور وأضيفي إلى التقويم" : "أكد الحضور وأضف إلى التقويم",
    arrival: "تمت الإضافة إلى التقويم",
    celebration: "تم",
    secretTitle: "",
    lateMessage: "",
  };
};

function namePlaceholder(gender: InviteGender) {
  return gender === "female" ? "ك" : gender === "male" ? "ك" : "ك/كِ";
}

const COPY: Record<InviteGender, InvitationCopy> = {
  female: makeCopy("female"),
  male: makeCopy("male"),
  neutral: makeCopy("neutral"),
};

function safelyDecode(value: string) {
  try {
    return value.includes("%") ? decodeURIComponent(value) : value;
  } catch {
    return value;
  }
}

function normalizedSearch(search: string) {
  if (/^https?:\/\//i.test(search)) {
    try { return new URL(search).search; } catch { return search; }
  }
  return search.startsWith("?") ? search : `?${search}`;
}

function normalizedName(value: string) {
  return safelyDecode(value).normalize("NFC").replace(/[\u200B-\u200D\uFEFF]/g, "").replace(/\s+/g, " ").replace(/^يا\s+/, "").trim();
}

export function getInviteProfile(search = window.location.search): InviteProfile {
  const params = new URLSearchParams(normalizedSearch(search));
  const rawGender = params.get("g")?.trim().toLowerCase();
  const gender: InviteGender = rawGender === "f" ? "female" : rawGender === "m" ? "male" : "neutral";
  const suppliedName = normalizedName(params.get("name") || "");
  const name = suppliedName || "ضيفنا";
  const extras = Object.fromEntries(Array.from(params.entries()).filter(([key]) => key !== "name" && key !== "g"));
  return { name, gender, isFemale: gender === "female", isMale: gender === "male", extras, copy: COPY[gender] };
}
