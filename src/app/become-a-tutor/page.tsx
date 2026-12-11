import type { Metadata } from "next";
import Image from "next/image";
import ContactForm from "../contact-form";

export const metadata: Metadata = {
  title: "Become a Tutor | Prevailers Academia Star Ltd",
  description: "Tell Prevailers about your teaching experience and interest in online tutoring.",
};

export default function BecomeTutorPage() {
  return <main>
    <section className="page-hero"><div className="page-width"><div className="section-kicker light"><span className="red-dot" /> JOIN OUR LEARNING COMMUNITY</div><h1>Become a<br /><em>tutor.</em></h1><p>Share your subject knowledge and your interest in helping learners grow through online tutoring.</p></div></section>
    <section className="feature-split page-width"><div className="feature-split-image"><Image src="/images/pexels-online-tutor-5905954.jpg" alt="Teacher explaining a lesson through her laptop" fill sizes="(max-width: 700px) 100vw, 45vw" /></div><div><div className="section-kicker"><span className="red-dot" /> TEACH WITH PURPOSE</div><h2>Help a learner find their next step.</h2><p>We welcome enquiries from tutors who can explain ideas clearly, listen to learners, and teach with patience. Tell us the subjects and levels you support, your experience, and when you are available.</p><p>Submitting an enquiry starts a conversation; it does not guarantee a tutoring role.</p></div></section>
    <section className="enroll-section page-width"><div className="enroll-side"><div className="section-kicker"><span className="red-dot" /> GET IN TOUCH</div><h2>Tell us about<br /><em>your teaching.</em></h2><p>Use the form to prepare an email to our team. Please send the message from your email app to complete your enquiry.</p></div><ContactForm kind="tutor" /></section>
  </main>;
}
