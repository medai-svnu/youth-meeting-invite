import { CalendarPlus, CheckCircle2, ChevronRight } from "lucide-react";
import { useMemo, useState } from "react";
import { useLocation } from "wouter";
import { getInviteProfile, THEOTOKOS_SCRIPTURES } from "@/lib/inviteProfile";

const LOGO_URL = "/manus-storage/youth-service-logo_a6060761.jpeg";
const THEOTOKOS_IMAGE = "/manus-storage/public/theotokos-icon-preview_7b7ded76.png";

function eventDate() { return new Date(2026, 11, 9, 19, 0, 0, 0); }
function calendarStamp(date: Date) { const part = (value: number) => String(value).padStart(2, "0"); return `${date.getFullYear()}${part(date.getMonth() + 1)}${part(date.getDate())}T${part(date.getHours())}${part(date.getMinutes())}00`; }
function calendarLink() { const start = eventDate(); const end = new Date(start.getTime() + 2 * 60 * 60 * 1000); const query = new URLSearchParams({ action: "TEMPLATE", text: "ليكن لي كقولك", dates: `${calendarStamp(start)}/${calendarStamp(end)}`, details: "ليكن لي كقولك — السيدة العذراء مريم" }); return `https://calendar.google.com/calendar/render?${query.toString()}`; }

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
      <header className="invite-nav"><button onClick={backToEntry} className="back-link"><ChevronRight size={18} /> رجوع</button><div className="brand-lockup"><img src={LOGO_URL} className="brand-logo" alt="شعار الاجتماع" /><span>ليكن لي كقولك</span></div></header>
      <section className="invite-hero story-screen"><div className="hero-text"><p className="invite-eyebrow">{profile.name}</p><h1>ليكن لي كقولك</h1><p className="hero-question">الأربعاء ٩ ديسمبر ٢٠٢٦ · الساعة ٧ مساءً</p></div><figure className="hero-icon"><img src={THEOTOKOS_IMAGE} alt="أيقونة قبطية للسيدة العذراء مريم والطفل يسوع" /></figure></section>
      <section className="scripture-section scripture-only" aria-labelledby="scripture-title"><h2 id="scripture-title">السيدة العذراء مريم</h2><div className="scripture-grid">{THEOTOKOS_SCRIPTURES.slice(0, 4).map((scripture) => <blockquote key={scripture.reference}>«{scripture.text}»<small>{scripture.reference}</small></blockquote>)}</div></section>
      <section className="action-section final-screen story-screen"><div><h2>نشوفك الأربعاء ٩ ديسمبر<br />الساعة ٧ مساءً</h2></div><div className="action-buttons"><a className={`calendar-action primary-join ${attending ? "is-attending" : ""}`} href={calendar} target="_blank" rel="noreferrer" onClick={confirmAttendance}>{attending ? <CheckCircle2 size={19} /> : <CalendarPlus size={19} />}<span>{attending ? "تمت الإضافة إلى التقويم" : profile.copy.attendanceButton}</span></a></div></section>
    </main>
  );
}
