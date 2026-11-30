import { CalendarDays, DoorOpen, Sparkles } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useLocation } from "wouter";
import { getInviteProfile, THEOTOKOS_SCRIPTURES } from "@/lib/inviteProfile";

const LOGO_URL = "/manus-storage/youth-service-logo_a6060761.jpeg";
const THEOTOKOS_IMAGE = "/manus-storage/public/theotokos-icon-preview_7b7ded76.png";
const EVENT_DATE = new Date(2026, 11, 2, 19, 0, 0, 0);

function getCountdown() {
  const distance = Math.max(0, EVENT_DATE.getTime() - Date.now());
  return { days: Math.floor(distance / 86400000), hours: Math.floor((distance / 3600000) % 24), minutes: Math.floor((distance / 60000) % 60), seconds: Math.floor((distance / 1000) % 60) };
}

export default function Home() {
  const [location, setLocation] = useLocation();
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);
  const [joined, setJoined] = useState(false);
  const [countdown, setCountdown] = useState(getCountdown);
  const params = useMemo(() => new URLSearchParams(window.location.search), [location]);
  const profile = useMemo(() => getInviteProfile(window.location.search), [location]);

  useEffect(() => {
    const timer = window.setInterval(() => setProgress((current) => {
      const next = Math.min(100, current + 20);
      if (next === 100) { window.clearInterval(timer); window.setTimeout(() => setLoading(false), 180); }
      return next;
    }), 120);
    return () => window.clearInterval(timer);
  }, []);
  useEffect(() => { const timer = window.setInterval(() => setCountdown(getCountdown()), 1000); return () => window.clearInterval(timer); }, []);

  const openInvitation = () => {
    if (joined) return;
    setJoined(true);
    window.setTimeout(() => setLocation(`/invite?${params.toString()}`), 520);
  };

  if (loading) return <main className="loading-screen" dir="ltr" aria-live="polite"><div className="loading-orbit"><i /><i /><span><Sparkles size={20} /></span></div><p>THEOTOKOS</p><div className="loading-track"><i style={{ width: `${progress}%` }} /></div><b>{progress}%</b><strong>ثيؤطوكوس</strong></main>;

  return (
    <main className={`entry-shell pulse-shell entry-${profile.gender}`} dir="rtl">
      <div className="entry-art" /><div className="entry-overlay" />
      <header className="site-header"><div className="brand-lockup"><img src={LOGO_URL} className="brand-logo" alt="شعار ثيؤطوكوس" /><span>ثيؤطوكوس</span></div><div className="header-day"><CalendarDays size={15} /> الأربعاء ٢ ديسمبر ٢٠٢٦</div></header>
      <section className="entry-card pulse-entry" aria-labelledby="entry-name">
        <div className="secret-date">ثيؤطوكوس</div>
        <div className="entry-name-ritual"><div className="entry-orbit" aria-hidden="true"><i /><i /><i /></div><p className="entry-kicker">{profile.copy.personalInvitation}</p><h1 id="entry-name" className="cinematic-name">{profile.name}</h1></div>
        <p className="entry-copy">اجتماع ثيؤطوكوس عن السيدة العذراء مريم.</p>
        <p className="coming-question">{profile.copy.ready}</p>
        <div className="entry-countdown" aria-label="العداد التنازلي ليوم ثيؤطوكوس"><p><CalendarDays size={14} /> الأربعاء ٢ ديسمبر ٢٠٢٦ · ٧ مساءً</p><div>{[[countdown.days, "يوم"], [countdown.hours, "ساعة"], [countdown.minutes, "دقيقة"], [countdown.seconds, "ثانية"]].map(([value, label]) => <span key={label}><b>{String(value).padStart(2, "0")}</b><small>{label}</small></span>)}</div></div>
        <button className={`open-invite pulse-cta ${joined ? "is-joined" : ""}`} type="button" onClick={openInvitation}><DoorOpen size={19} /><span>{joined ? "جاري فتح الدعوة" : profile.copy.openStamp}</span><b>ثيؤطوكوس</b></button>
      </section>
      <figure className="entry-icon-panel"><img src={THEOTOKOS_IMAGE} alt="أيقونة قبطية للسيدة العذراء مريم والطفل يسوع" /><figcaption><span>السيدة العذراء مريم</span><b>ثيؤطوكوس</b></figcaption></figure>
      <section className="scripture-card entry-scripture scripture-list" aria-label="آيات عن السيدة العذراء مريم"><span>آيات من الكتاب المقدس</span>{THEOTOKOS_SCRIPTURES.slice(0, 2).map((scripture) => <blockquote key={scripture.reference}>«{scripture.text}»<small>{scripture.reference}</small></blockquote>)}</section>
      <p className="made-by">made by meky</p>
    </main>
  );
}
