import { CalendarPlus, CheckCircle2, ChevronRight } from "lucide-react";
import { useMemo, useState } from "react";
import { useLocation } from "wouter";
import { getInviteProfile } from "@/lib/inviteProfile";

const LOGO_URL = "/manus-storage/youth-service-logo_a6060761.jpeg";
const CHRISTMAS_IMAGE = "/manus-storage/public/async-images/G1BdZbCjXNlq4HqHvktXKH/image-1.webp";
const VENUE = "";

const PARTY_EVENT = [
  "BEGIN:VEVENT",
  "UID:youth-meeting-20261223@example.com",
  "DTSTART:20261223T190000",
  "DTEND:20261223T210000",
  "SUMMARY:اجتماع الشباب · الأربع — حفلة الكريسماس",
  "DESCRIPTION:إحصاء أيامنا — يوم مميز · فقرات · هدايا",
  "END:VEVENT",
];

const TASBEEHA_EVENT = [
  "BEGIN:VEVENT",
  "UID:youth-meeting-20261216@example.com",
  "DTSTART:20261216T190000",
  "DTEND:20261216T210000",
  "SUMMARY:اجتماع الشباب · الأربع — تسبحة",
  "DESCRIPTION:باب السما",
  "END:VEVENT",
];

function calendarLink(partyOnly: boolean) {
  const ical = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Youth Meeting//AR",
    "CALSCALE:GREGORIAN",
    ...(partyOnly ? PARTY_EVENT : [...TASBEEHA_EVENT, ...PARTY_EVENT]),
    "END:VCALENDAR",
  ].join("\r\n");
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(ical)}`;
}

function basePath(path: string) {
  if (path.startsWith("/warm")) return "/warm";
  if (path.startsWith("/rich")) return "/rich";
  if (path.startsWith("/party")) return "/party";
  return "";
}

export default function Invite() {
  const [location, setLocation] = useLocation();
  const base = basePath(location);
  const partyOnly = base === "/party";
  const theme = base === "/warm" ? "theme-warm" : base === "/rich" ? "theme-rich" : "";
  const params = useMemo(() => new URLSearchParams(window.location.search), [location]);
  const profile = useMemo(() => getInviteProfile(window.location.search), [location]);
  const [attending, setAttending] = useState(false);
  const [giftsOpen, setGiftsOpen] = useState(false);
  const calendar = useMemo(() => calendarLink(partyOnly), [partyOnly]);
  const backToEntry = () => setLocation(`${base}?${params.toString()}`);
  const confirmAttendance = () => setAttending(true);

  return (
    <main className={`invite-page pulse-invite invite-${profile.gender} ${theme}`} dir="rtl">
      <div className="invite-particles" aria-hidden="true"><i /><i /><i /><i /><i /></div>
      <div className="christmas-lights" aria-hidden="true"><i /><i /><i /><i /><i /></div>
      <header className="invite-nav"><button onClick={backToEntry} className="back-link"><ChevronRight size={18} /> رجوع</button><div className="brand-lockup"><img src={LOGO_URL} className="brand-logo" alt="شعار اجتماع الشباب" /><span>Christmas Experience · اجتماع الشباب</span></div></header>

      <section className={`invite-hero story-screen christmas-main-hero ${giftsOpen ? "gifts-open" : ""}`}><div className="hero-text"><p className="invite-eyebrow">{profile.name} · دعوة خاصة</p><h1>إحصاء أيامنا</h1><p>فقرات · هدايا ومفاجآت · احتفال وأجواء كريسماس</p><p className="hero-question">الأربع ٢٣ ديسمبر · ٧ مساءً</p></div><figure className="hero-icon christmas-tree-panel"><img src={CHRISTMAS_IMAGE} alt="شجرة كريسماس مضاءة" /><figcaption><span>إحصاء أيامنا</span><small>٢٣ ديسمبر</small></figcaption></figure><div className="personal-note neon-note"><span>الحدث الرئيسي</span><strong>«إِحْصَاءَ أَيَّامِنَا هَكَذَا عَلِّمْنَا فَنُؤْتَى قَلْبَ حِكْمَةٍ»</strong><small>مزمور ٩٠: ١٢</small></div><div className="christmas-gifts" aria-label="زينة تفاعلية"><button type="button" aria-label="فتح الهدية الأولى" onClick={() => setGiftsOpen((value) => !value)}><i /></button><button type="button" aria-label="فتح الهدية الثانية" onClick={() => setGiftsOpen((value) => !value)}><i /></button></div></section>

      <section className="scripture-section scripture-only opening-scripture" aria-labelledby="opening-scripture-title"><div className="section-kicker">آية</div><h2 id="opening-scripture-title">لا تخافوا!</h2><div className="scripture-grid scripture-single"><blockquote>«لا تخافوا! فها أنا أبشركم بفرح عظيم يكون لجميع الشعب» — <small>لوقا ٢: ١٠</small></blockquote></div></section>

      <section className="program-section christmas-program" aria-labelledby="dates-title"><div className="program-head"><p>{partyOnly ? "الحدث الرئيسي" : "ليلتان · احتفال واحد"}</p><h2 id="dates-title">{partyOnly ? "حفلة الكريسماس" : <>تسبحة باب السما أولًا<br />ثم الحدث الرئيسي</>}</h2></div><div className="christmas-sessions">
        {!partyOnly && (<article className="christmas-session christmas-session-first christmas-secondary-event"><time>الأربع ١٦ ديسمبر<br />٧ مساءً</time><div><h3>تسبحة</h3><p>باب السما</p></div></article>)}
        <article className="christmas-session christmas-session-second christmas-main-event"><time>الأربع ٢٣ ديسمبر<br />٧ مساءً</time><div><h3>حفلة الكريسماس</h3><p>إحصاء أيامنا</p><blockquote>«إِحْصَاءَ أَيَّامِنَا هَكَذَا عَلِّمْنَا فَنُؤْتَى قَلْبَ حِكْمَةٍ» — <small>مزمور ٩٠: ١٢</small></blockquote><p className="session-details">يوم مميز.. فقرات وهدايا واحتفال يجمعنا</p></div></article>
      </div></section>

      <section className="contemplation-card" aria-label="تأمل"><p>الميلاد مش ذكرى بنفتكرها، هو فرح بنستقبله كل سنة من جديد.</p></section>

      <section className="scripture-section scripture-only closing-scripture" aria-labelledby="closing-scripture-title"><div className="section-kicker">آية</div><h2 id="closing-scripture-title">المجد لله</h2><div className="scripture-grid scripture-single"><blockquote>«المجد لله في الأعالي، وعلى الأرض السلام، وبالناس المسرة» — <small>لوقا ٢: ١٤</small></blockquote></div></section>

      <section className="action-section final-screen story-screen"><div><p>اجتماع الشباب · الأربع</p><h2>نشوفك الأربع</h2><span>{partyOnly ? "الأربع ٢٣ ديسمبر · ٧ مساءً" : <>الأربع ١٦ ديسمبر · ٧ مساءً<br />الأربع ٢٣ ديسمبر · ٧ مساءً</>}</span><span className="venue-line">{VENUE}</span></div><div className="action-buttons"><a className={`calendar-action primary-join ${attending ? "is-attending" : ""}`} href={calendar} download="اجتماع-الشباب.ics" onClick={confirmAttendance}>{attending ? <CheckCircle2 size={19} /> : <CalendarPlus size={19} />}<span>{attending ? "تمت الإضافة إلى التقويم" : partyOnly ? profile.copy.attendanceButtonSingle : profile.copy.attendanceButton}</span></a></div></section>
    </main>
  );
}
