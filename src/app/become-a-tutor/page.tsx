import type { Metadata } from "next";
import Image from "next/image";
import ContactForm from "../contact-form";

export const metadata: Metadata = {
  title: "Become a Tutor | Prevailers Academia Star Ltd",
  description: "Tell Prevailers about your teaching experience and interest in online tutoring.",
};

export default function BecomeTutorPage() {
  return <main>
    <section className="page-hero"><div className="page-width"><div className="section-kicker light"><span className="red-dot" /> JOIN OUR LEARNING COMMUNITY</div><h1>Become a<br /><em>tutor<span className="accent-period">.</span></em></h1><p>Share your subject knowledge and your interest in helping learners grow through online tutoring.</p></div></section>
    <section className="feature-split page-width"><div className="feature-split-image"><Image src="/images/pexels-tutor-6266984.jpg" alt="Tutor presenting a lesson to an online learner" fill sizes="(max-width: 700px) 100vw, 45vw" /></div><div><div className="section-kicker"><span className="red-dot" /> TEACH WITH PURPOSE</div><h2>Help a learner find their next step<span className="accent-period">.</span></h2><p>We welcome enquiries from tutors who can explain ideas clearly, listen to learners, and teach with patience. Tell us the subjects and levels you support, your experience, and when you are available.</p></div></section>
    <section className="enroll-section page-width"><div className="enroll-side"><div className="section-kicker"><span className="red-dot" /> GET IN TOUCH</div><h2>Tell us about<br /><em>your teaching<span className="accent-period">.</span></em></h2><p>Share the subjects you teach, your experience, and when you are available.</p></div><ContactForm kind="tutor" /></section>
  </main>;
}
