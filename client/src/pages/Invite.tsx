import { CalendarPlus, CheckCircle2, ChevronRight } from "lucide-react";
import { useMemo, useState } from "react";
import { useLocation } from "wouter";
import { getInviteProfile, THEOTOKOS_SCRIPTURES } from "@/lib/inviteProfile";

const LOGO_URL = "/manus-storage/youth-service-logo_a6060761.jpeg";
const THEOTOKOS_IMAGE = "/manus-storage/public/theotokos-icon-preview_7b7ded76.png";

function eventDate() { return new Date(2026, 11, 2, 19, 0, 0, 0); }
function calendarStamp(date: Date) { const part = (value: number) => String(value).padStart(2, "0"); return `${date.getFullYear()}${part(date.getMonth() + 1)}${part(date.getDate())}T${part(date.getHours())}${part(date.getMinutes())}00`; }
function calendarLink() { const start = eventDate(); const end = new Date(start.getTime() + 2 * 60 * 60 * 1000); const query = new URLSearchParams({ action: "TEMPLATE", text: "ثيؤطوكوس", dates: `${calendarStamp(start)}/${calendarStamp(end)}`, details: "ثيؤطوكوس — السيدة العذراء مريم" }); return `https://calendar.google.com/calendar/render?${query.toString()}`; }

export default function Invite() {
  const [location, setLocation] = useLocation();
  const params = useMemo(() => new URLSearchParams(window.location.search), [location]);
  const profile = useMemo(() => getInviteProfile(window.location.search), [location]);
  const [attending, setAttending] = useState(false);
  const calendar = useMemo(calendarLink, []);
  const backToEntry = () => setLocation(`/?${params.toString()}`);
  const confirmAttendance = () => setAttending(true);

  return (
    <main className={`invite-page pulse-invite invite-${profile.gender}`} dir="rtl">
      <div className="invite-particles" aria-hidden="true"><i /><i /><i /><i /><i /></div>
      <header className="invite-nav"><button onClick={backToEntry} className="back-link"><ChevronRight size={18} /> رجوع</button><div className="brand-lockup"><img src={LOGO_URL} className="brand-logo" alt="شعار ثيؤطوكوس" /><span>ثيؤطوكوس</span></div></header>
      <section className="invite-hero story-screen"><div className="hero-text"><p className="invite-eyebrow">{profile.name}</p><h1>ثيؤطوكوس</h1><p>اجتماع عن السيدة العذراء مريم.</p><p className="hero-question">الأربعاء ٢ ديسمبر ٢٠٢٦ · الساعة ٧ مساءً</p></div><figure className="hero-icon"><img src={THEOTOKOS_IMAGE} alt="أيقونة قبطية للسيدة العذراء مريم والطفل يسوع" /><figcaption><span>ثيؤطوكوس</span><small>السيدة العذراء مريم</small></figcaption></figure><div className="personal-note neon-note"><span>اسم الاجتماع</span><strong>ثيؤطوكوس</strong><small>الأربعاء ٢ ديسمبر ٢٠٢٦ · ٧ مساءً</small></div></section>
      <section className="scripture-section scripture-only" aria-labelledby="scripture-title"><div className="section-kicker">آيات من الكتاب المقدس</div><h2 id="scripture-title">السيدة العذراء مريم</h2><div className="scripture-grid">{THEOTOKOS_SCRIPTURES.map((scripture) => <blockquote key={scripture.reference}>«{scripture.text}»<small>{scripture.reference}</small></blockquote>)}</div></section>
      <section className="action-section final-screen story-screen"><div><p>التفاصيل العملية</p><h2>ثيؤطوكوس<br />الأربعاء ٢ ديسمبر ٢٠٢٦</h2><span>الساعة ٧ مساءً</span></div><div className="action-buttons"><a className={`calendar-action primary-join ${attending ? "is-attending" : ""}`} href={calendar} target="_blank" rel="noreferrer" onClick={confirmAttendance}>{attending ? <CheckCircle2 size={19} /> : <CalendarPlus size={19} />}<span>{attending ? "تمت الإضافة إلى التقويم" : profile.copy.attendanceButton}</span></a></div></section>
      <p className="calendar-note">الأربعاء ٢ ديسمبر ٢٠٢٦ · الساعة ٧ مساءً</p><p className="made-by">made by meky</p>
    </main>
  );
}
