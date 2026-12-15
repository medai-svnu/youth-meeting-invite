import { CalendarDays, DoorOpen, Sparkles } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useLocation } from "wouter";
import { getInviteProfile } from "@/lib/inviteProfile";

const LOGO_URL = "/manus-storage/youth-service-logo_a6060761.jpeg";
const CHRISTMAS_IMAGE = "/manus-storage/public/async-images/G1BdZbCjXNlq4HqHvktXKH/image-1.webp";

export default function Home() {
  const [location, setLocation] = useLocation();
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);
  const [joined, setJoined] = useState(false);
  const base = location.startsWith("/warm") ? "/warm" : location.startsWith("/rich") ? "/rich" : location.startsWith("/party") ? "/party" : "";
  const theme = base === "/warm" ? "theme-warm" : "theme-rich";
  const params = useMemo(() => new URLSearchParams(window.location.search), [location]);
  const profile = useMemo(() => getInviteProfile(window.location.search), [location]);

  useEffect(() => {
    const timer = window.setInterval(() => setProgress((current) => {
      const next = Math.min(100, current + 20);
      if (next === 100) {
        window.clearInterval(timer);
        window.setTimeout(() => setLoading(false), 180);
      }
      return next;
    }), 120);
    return () => window.clearInterval(timer);
  }, []);

  const openInvitation = () => {
    if (joined) return;
    setJoined(true);
    window.setTimeout(() => setLocation(`${base}/invite?${params.toString()}`), 520);
  };

  if (loading) {
    return <main className={`loading-screen ${theme}`} dir="rtl" aria-live="polite"><div className="loading-orbit"><i /><i /><span><Sparkles size={20} /></span></div><p>اجتماع الشباب</p><div className="loading-track"><i style={{ width: `${progress}%` }} /></div><b>{progress}%</b><strong>الأربع</strong></main>;
  }

  return (
    <main className={`entry-shell pulse-shell entry-${profile.gender} christmas-entry ${theme}`} dir="rtl">
      <div className="entry-art" /><div className="entry-overlay" />
      <div className="christmas-lights" aria-hidden="true"><i /><i /><i /><i /><i /></div>
      <header className="site-header"><div className="brand-lockup"><img src={LOGO_URL} className="brand-logo" alt="شعار اجتماع الشباب" /><span>Christmas Experience · اجتماع الشباب</span></div><div className="header-day"><CalendarDays size={15} /> ٢٣ ديسمبر ٢٠٢٦ · ٧ مساءً</div></header>
      <section className="entry-card pulse-entry" aria-labelledby="entry-name">
        <div className="secret-date">إحصاء أيامنا</div>
        <div className="entry-name-ritual"><div className="entry-orbit" aria-hidden="true"><i /><i /><i /></div><p className="entry-kicker">دعوة خاصة إلى ليلة الكريسماس</p><h1 id="entry-name" className="cinematic-name">{profile.name}</h1></div>
        <p className="coming-question christmas-hero-date">الأربع ٢٣ ديسمبر · ٧ مساءً</p>
        {base !== "/party" && (<p className="entry-tasbeeha-date"><span>تسبحة باب السما</span><b>الأربع ١٦ ديسمبر · ٧ مساءً</b></p>)}
        <p className="christmas-hero-subtitle">فقرات · هدايا ومفاجآت · احتفال وأجواء كريسماس</p>
        <button className={`open-invite pulse-cta ${joined ? "is-joined" : ""}`} type="button" onClick={openInvitation}><DoorOpen size={19} /><span>{joined ? "جاري فتح الدعوة" : profile.copy.openStamp}</span><b>الأربع</b></button>
      </section>
      <figure className="entry-icon-panel christmas-tree-panel"><img src={CHRISTMAS_IMAGE} alt="شجرة كريسماس مضاءة" /><figcaption><span>إحصاء أيامنا</span><b>٢٣ ديسمبر</b></figcaption></figure>
      <section className="scripture-card entry-scripture scripture-list" aria-label="آية الميلاد"><span>آية</span><blockquote>«لا تخافوا! فها أنا أبشركم بفرح عظيم يكون لجميع الشعب» — <small>لوقا ٢: ١٠</small></blockquote></section>
    </main>
  );
}
