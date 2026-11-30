/**
 * Dynamic invitation profile: URL → parameters → typed state → personal Arabic copy.
 * The g parameter is the sole source of gendered wording; names are never used to infer it.
 */
export type InviteGender = "female" | "male" | "neutral";

type InvitationCopy = {
  personalInvitation: string;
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

export type InviteProfile = {
  name: string;
  gender: InviteGender;
  isFemale: boolean;
  isMale: boolean;
  extras: Record<string, string>;
  copy: InvitationCopy;
};

const COPY: Record<InviteGender, InvitationCopy> = {
  female: {
    personalInvitation: "دعوة خاصة ليوم ثيؤطوكوس 🤍",
    ready: "مستعدة تكتشفي جمال العدرا؟",
    openStamp: "افتحي الدعوة",
    openingHeadline: (name) => `يا ${name}، العدرا أمّنا وحنانها بيجمعنا.`,
    openingBody: "مساحة دافئة نقترب فيها من السيدة العذراء مريم، ونتأمل في إيمانها ووداعتها وشفاعتها.",
    noteLabel: "موضوع اليوم",
    personalNote: "تعالي بقلب مفتوح؛ مع العدرا نتعلم نقول نعم لربنا بثقة وسلام.",
    programHeadline: "رحلة قصيرة مع أم النور.",
    reactionHint: "اختاري الكلمة الأقرب لقلبك مع العدرا.",
    shareText: "دي دعوتي ليوم «ثيؤطوكوس» عن السيدة العذراء مريم يوم الأربعاء ٢ ديسمبر الساعة ٧ مساءً. ياريت تكوني معانا.",
    shareButton: "شاركي الدعوة",
    copiedLink: "تم نسخ الرابط. شاركيه مع صحابك.",
    finalWait: "تعالي نعيش يومًا فيه سلام ونعمة وبركة العدرا.",
    finalLead: "ثيؤطوكوس تجمعنا.",
    finalStrong: "والعدرا تشفع فينا.",
    attendanceButton: "أنا جاية معاكم",
    arrival: "مستنيينك بمحبة 🤍",
    celebration: "بركة العدرا معانا 🤍",
    secretTitle: "سلام العدرا",
    lateMessage: "خلي قلبك هادي، واطلب شفاعة أم النور.",
  },
  male: {
    personalInvitation: "دعوة خاصة ليوم ثيؤطوكوس 🤍",
    ready: "جاهز تكتشف جمال العدرا؟",
    openStamp: "افتح الدعوة",
    openingHeadline: (name) => `يا ${name}، العدرا أمّنا وحنانها بيجمعنا.`,
    openingBody: "مساحة دافئة نقترب فيها من السيدة العذراء مريم، ونتأمل في إيمانها ووداعتها وشفاعتها.",
    noteLabel: "موضوع اليوم",
    personalNote: "تعالى بقلب مفتوح؛ مع العدرا نتعلم نقول نعم لربنا بثقة وسلام.",
    programHeadline: "رحلة قصيرة مع أم النور.",
    reactionHint: "خد الكلمة الأقرب لقلبك مع العدرا.",
    shareText: "دي دعوتي ليوم «ثيؤطوكوس» عن السيدة العذراء مريم يوم الأربعاء ٢ ديسمبر الساعة ٧ مساءً. ياريت تكون معانا.",
    shareButton: "شارك الدعوة",
    copiedLink: "تم نسخ الرابط. شاركه مع صحابك.",
    finalWait: "تعالى نعيش يومًا فيه سلام ونعمة وبركة العدرا.",
    finalLead: "ثيؤطوكوس تجمعنا.",
    finalStrong: "والعدرا تشفع فينا.",
    attendanceButton: "أنا جاي معاكم",
    arrival: "مستنيينك بمحبة 🤍",
    celebration: "بركة العدرا معانا 🤍",
    secretTitle: "سلام العدرا",
    lateMessage: "خلي قلبك هادي، واطلب شفاعة أم النور.",
  },
  neutral: {
    personalInvitation: "دعوة خاصة ليوم ثيؤطوكوس 🤍",
    ready: "جاهز/ة تكتشف/ي جمال العدرا؟",
    openStamp: "افتح الدعوة",
    openingHeadline: (name) => `يا ${name}، العدرا أمّنا وحنانها بيجمعنا.`,
    openingBody: "مساحة دافئة نقترب فيها من السيدة العذراء مريم، ونتأمل في إيمانها ووداعتها وشفاعتها.",
    noteLabel: "موضوع اليوم",
    personalNote: "تعالى/ي بقلب مفتوح؛ مع العدرا نتعلم نقول نعم لربنا بثقة وسلام.",
    programHeadline: "رحلة قصيرة مع أم النور.",
    reactionHint: "خد/ي الكلمة الأقرب لقلبك مع العدرا.",
    shareText: "دي دعوة ليوم «ثيؤطوكوس» عن السيدة العذراء مريم يوم الأربعاء ٢ ديسمبر الساعة ٧ مساءً. ياريت تكون/ي معانا.",
    shareButton: "مشاركة الدعوة",
    copiedLink: "تم نسخ الرابط. شاركه بالطريقة التي تناسبك.",
    finalWait: "تعالى/ي نعيش يومًا فيه سلام ونعمة وبركة العدرا.",
    finalLead: "ثيؤطوكوس تجمعنا.",
    finalStrong: "والعدرا تشفع فينا.",
    attendanceButton: "أنا جاي/ة معاكم",
    arrival: "مستنيينك بمحبة 🤍",
    celebration: "بركة العدرا معانا 🤍",
    secretTitle: "سلام العدرا",
    lateMessage: "خلي قلبك هادي، واطلب شفاعة أم النور.",
  },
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
    try {
      return new URL(search).search;
    } catch {
      return search;
    }
  }
  return search.startsWith("?") ? search : `?${search}`;
}

function normalizedName(value: string) {
  return safelyDecode(value)
    .normalize("NFC")
    .replace(/[\u200B-\u200D\uFEFF]/g, "")
    .replace(/\s+/g, " ")
    .replace(/^يا\s+/, "")
    .trim();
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
