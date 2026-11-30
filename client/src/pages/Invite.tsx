/**
 * Design philosophy: رحلة فخمة وهادئة حول السيدة العذراء مريم واسمها ثيؤطوكوس.
 */
import { CalendarPlus, CheckCircle2, ChevronRight, Copy, Heart, MessageCircle, Share2, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { useLocation } from "wouter";
import { getInviteProfile } from "@/lib/inviteProfile";

const LOGO_URL = "/manus-storage/youth-service-logo_a6060761.jpeg";
const SARHNE_URL = "https://shabab2027.sarhne.com";
type Session = { title: string; note: string };
type Vibe = { emoji: string; title: string; copy: string };

function nextWednesdayAtSeven() {
  return new Date(2026, 11, 2, 19, 0, 0, 0);
}

function calendarStamp(date: Date) {
  const part = (value: number) => String(value).padStart(2, "0");
  return `${date.getFullYear()}${part(date.getMonth() + 1)}${part(date.getDate())}T${part(date.getHours())}${part(date.getMinutes())}00`;
}

function calendarLink() {
  const start = nextWednesdayAtSeven();
  const end = new Date(start.getTime() + 2 * 60 * 60 * 1000);
  const query = new URLSearchParams({
    action: "TEMPLATE",
    text: "ثيؤطوكوس — يوم عن السيدة العذراء مريم",
    dates: `${calendarStamp(start)}/${calendarStamp(end)}`,
    details: "ثيؤطوكوس — نتأمل في إيمان السيدة العذراء مريم ووداعتها وشفاعتها",
  });
  return `https://calendar.google.com/calendar/render?${query.toString()}`;
}

const vibes: Vibe[] = [
  { emoji: "🌟", title: "إيمان", copy: "نتعلم من نعمها وثقتها" },
  { emoji: "🤍", title: "وداعة", copy: "قلب هادي ومليان سلام" },
  { emoji: "👑", title: "أم النور", copy: "نقترب من أمنا الحنونة" },
  { emoji: "🙏", title: "شفاعة", copy: "نطلب صلاتها من أجلنا" },
];

export default function Invite() {
  const [location, setLocation] = useLocation();
  const params = useMemo(() => new URLSearchParams(window.location.search), [location]);
  const profile = useMemo(() => getInviteProfile(window.location.search), [location]);
  const [attending, setAttending] = useState(false);
  const [shareNote, setShareNote] = useState("");
  const [reaction, setReaction] = useState<string | null>(null);
  const [flyingReaction, setFlyingReaction] = useState<string | null>(null);
  const [celebrating, setCelebrating] = useState(false);
  const calendar = useMemo(calendarLink, []);

  const sessions: Session[] = [
    { title: "نسمع البشارة", note: "نتأمل في قبول العذراء لمشيئة الله بإيمان." },
    { title: "نتعلم الوداعة", note: "نكتشف كيف يكون القلب الهادئ قويًا ومثمرًا." },
    { title: "نفرح بأمنا", note: "نعيش تسابيح وفرح السيدة العذراء مريم." },
    { title: "نطلب شفاعتها", note: "نخرج ببركة ورجاء ونرفع قلوبنا للصلاة." },
  ];

  const backToEntry = () => setLocation(`/?${params.toString()}`);
  const share = async () => {
    const url = window.location.href;
    const text = profile.copy.shareText;
    try {
      if (navigator.share) {
        await navigator.share({ title: "ثيؤطوكوس", text, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setShareNote(profile.copy.copiedLink);
    } catch (error) {
      if ((error as Error).name !== "AbortError") setShareNote("لم نتمكن من فتح المشاركة الآن.");
    }
  };

  const chooseVibe = (emoji: string) => {
    setReaction(emoji);
    setFlyingReaction(emoji);
    window.setTimeout(() => setFlyingReaction(null), 820);
  };

  const confirmAttendance = () => {
    setAttending(true);
    setCelebrating(true);
    window.setTimeout(() => setCelebrating(false), 1000);
  };

  return (
    <main className={`invite-page pulse-invite invite-${profile.gender}`} dir="rtl">
      <div className="invite-particles" aria-hidden="true"><i /><i /><i /><i /><i /></div>
      <div className="journey-run" aria-hidden="true"><i /><i /><i /><i /></div>
      <header className="invite-nav">
        <button onClick={backToEntry} className="back-link"><ChevronRight size={18} /> رجوع</button>
        <div className="brand-lockup"><img src={LOGO_URL} className="brand-logo" alt="شعار ثيؤطوكوس" /><span>ثيؤطوكوس</span></div>
      </header>
      <section className="invite-hero story-screen">
        <div className="hero-text">
          <p className="invite-eyebrow">HEY, {profile.name} 👀</p>
          <div className="hero-date-stack" dir="ltr"><strong>THEOTOKOS</strong><span>MARY, OUR MOTHER</span></div>
          <h1>{profile.copy.openingHeadline(profile.name)}</h1>
          <p>{profile.copy.openingBody}</p>
          <p className="hero-question">{profile.copy.ready} <b>ARE YOU IN?</b></p>
        </div>
        <div className="personal-note neon-note">
          <span>{profile.copy.noteLabel}</span>
          <strong>{profile.copy.personalNote}</strong>
          <small>ثيؤطوكوس · الأربعاء ٢ ديسمبر · ٧ مساءً</small>
        </div>
      </section>

      <section className="why-section story-screen" aria-labelledby="why-title">
        <div className="section-kicker">A WARM INVITATION</div>
        <h2 id="why-title"><span>ليه ثيؤطوكوس؟</span><small>MARY, OUR MOTHER</small></h2>
        <p>لأن السيدة العذراء مريم أمنا، وفي سيرتها نتعلم الإيمان والوداعة والفرح والرجاء.</p>
        <div className="vibe-grid">
          {vibes.map((vibe) => <article key={vibe.title} className="vibe-card"><span>{vibe.emoji}</span><h3>{vibe.title}</h3><p>{vibe.copy}</p></article>)}
        </div>
      </section>

      <section className="sarhne-section sarhne-featured story-screen" aria-labelledby="sarhne-title">
        <div className="sarhne-mark"><MessageCircle size={22} /></div>
        <div>
          <p className="section-kicker">مهم لكل الشباب · YOUR VOICE MATTERS</p>
          <h2 id="sarhne-title">قول لنا لمستك إيه</h2>
          <p>اكتب لنا آية أو فكرة أو طلب صلاة نفسك تشاركه عن السيدة العذراء مريم. كلمتك جزء من بركة اليوم.</p>
        </div>
        <a className="sarhne-action" href={SARHNE_URL} target="_blank" rel="noreferrer">
          <MessageCircle size={18} />
          <span>اكتب رأيك دلوقتي</span>
        </a>
      </section>

      <section className="program-section story-screen" aria-labelledby="program-title">
        <div className="program-head"><p>THEOTOKOS JOURNEY</p><h2 id="program-title">{profile.copy.programHeadline}</h2></div>
        <ol className={`male-sessions ${profile.isFemale ? "soft-sessions" : ""}`}>
          {sessions.map((session) => <li key={session.title}><span /><div><h3>{session.title}</h3><p>{session.note}</p></div></li>)}
        </ol>
      </section>

      <section className="reaction-section story-screen" aria-labelledby="reaction-title">
        <div><p className="section-kicker">A MOMENT WITH MARY</p><h2 id="reaction-title"><span>داخل بإيه مع العدرا؟</span><small>YOUR HEART</small></h2><span>{profile.copy.reactionHint}</span></div>
        <div className="reaction-row">
          {vibes.map((vibe) => <button className={reaction === vibe.emoji ? "is-selected" : ""} type="button" key={vibe.emoji} onClick={() => chooseVibe(vibe.emoji)}><b>{vibe.emoji}</b><small>{reaction === vibe.emoji ? "1" : "0"}</small></button>)}
          {flyingReaction && <i className="flying-reaction" aria-hidden="true">{flyingReaction}</i>}
        </div>
      </section>

      <section className="action-section final-screen story-screen">
        <div className="arrival-orbit" aria-hidden="true"><i /><i /><Sparkles size={16} /></div>
        <div className="final-seal" aria-hidden="true"><i /><i /></div>
        <div>
          <p><Sparkles size={15} /> A BLESSED EVENING</p>
          <h2>{profile.copy.finalLead}<br />{profile.copy.finalStrong} 🤍</h2>
          <span>{profile.copy.finalWait}</span>
        </div>
        <div className="action-buttons">
          <a className={`calendar-action primary-join ${attending ? "is-attending" : ""}`} href={calendar} target="_blank" rel="noreferrer" onClick={confirmAttendance}>
            {attending ? <CheckCircle2 size={19} /> : <CalendarPlus size={19} />}
            <span>{attending ? profile.copy.arrival : profile.copy.attendanceButton}</span>
          </a>
          <button className="share-action" onClick={share}><Share2 size={18} /> {profile.copy.shareButton}</button>
          {shareNote && <p className="share-note"><Copy size={14} /> {shareNote}</p>}
        </div>
        {celebrating && <div className="celebration-burst invite-burst" aria-live="polite"><i>✦</i><i>✦</i><i>✦</i><i>✦</i><strong>{profile.copy.celebration}</strong></div>}
      </section>
      <section className="scripture-section" aria-labelledby="scripture-title">
        <div className="section-kicker">WORDS FROM THE GOSPEL</div>
        <h2 id="scripture-title">كلمات عن أم النور</h2>
        <div className="scripture-grid">
          <blockquote>«هوذا منذ الآن جميع الأجيال تطوبني.»<small>لوقا ١: ٤٨</small></blockquote>
          <blockquote>«طوبى للتي آمنت أن يتم ما قيل لها من قبل الرب.»<small>لوقا ١: ٤٥</small></blockquote>
          <blockquote>«مهما قال لكم فافعلوه.»<small>يوحنا ٢: ٥</small></blockquote>
        </div>
      </section>
      <p className="calendar-note"><Heart size={14} /> سجّل الأربعاء ٢ ديسمبر الساعة ٧ مساءً، وتعالى نعيش بركة ثيؤطوكوس.</p>
      <p className="made-by">made by meky</p>
    </main>
  );
}
