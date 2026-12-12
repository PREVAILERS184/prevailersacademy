import Link from "next/link";
import Image from "next/image";

export default function OnlineLearningPage() {
  return <main>
    <section className="page-hero"><div className="page-width"><div className="section-kicker light"><span className="red-dot" /> THE ONLINE EXPERIENCE</div><h1>Connected by learning<span className="accent-period">.</span><br /><em>Not by location<span className="accent-period">.</span></em></h1><p>Prevailers Academy is an online-first tutoring experience. Learn from a place that works for you, with the support and focus to keep moving forward.</p></div></section>
    <section className="support-contact-banner online-learning-banner" aria-labelledby="online-learning-title">
      <Image src="/images/pexels-online-teacher-8423123.jpg" alt="Teacher using a laptop while guiding a learner" fill sizes="100vw" className="support-contact-image" />
      <div className="support-contact-shade" aria-hidden="true" />
      <div className="support-contact-content page-width"><div className="online-learning-copy">
        <div className="section-kicker light"><span className="red-dot" /> LEARN LIVE</div>
        <h2 id="online-learning-title">A learning space without walls<span className="accent-period">.</span></h2>
        <p>Online sessions bring conversation, questions, and explanations directly to the learner. Join from a comfortable place with a reliable internet connection.</p>
        <p>We do not currently operate a physical campus. Our focus is on live online learning that fits into everyday life.</p>
        <Link className="text-link" href="/programs">Explore subject areas <span aria-hidden="true">↗</span></Link>
      </div></div>
    </section>
    <section className="online-points"><div className="page-width"><div className="section-kicker"><span className="red-dot" /> WHY ONLINE</div><div className="online-points-grid"><div className="online-point"><span>01 / ACCESS</span><h3>Learn from wherever you are<span className="accent-period">.</span></h3><p>Join learning sessions from home or another comfortable place with a reliable internet connection.</p></div><div className="online-point"><span>02 / FOCUS</span><h3>Make room for questions<span className="accent-period">.</span></h3><p>A live format creates opportunities to pause, ask, practise, and revisit ideas that need more attention.</p></div><div className="online-point"><span>03 / PROGRESS</span><h3>Keep building confidence<span className="accent-period">.</span></h3><p>Small steps in understanding can add up to a stronger foundation for what comes next.</p></div></div></div></section>
    <section className="online-note page-width"><p>“We believe every learner deserves the chance to understand, participate, and prevail<span className="accent-period">.</span>”</p><small>THE IDEA BEHIND PREVAILERS ACADEMY</small></section>
  </main>;
}
