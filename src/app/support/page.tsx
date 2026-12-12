import type { Metadata } from "next";
import Image from "next/image";
import ContactForm from "../contact-form";

export const metadata: Metadata = {
  title: "Help & Support | Prevailers Academia Star Ltd",
  description: "Get help with enrollment, classes, technical issues, complaints, or feedback.",
};

export default function SupportPage() {
  return <main>
    <section className="page-hero"><div className="page-width"><div className="section-kicker light"><span className="red-dot" /> HERE TO HELP</div><h1>Help &amp;<br /><em>support.</em></h1><p>Have a question, need assistance, or want to share a concern? Let us know how we can help.</p></div></section>
    <section className="feature-split page-width"><div className="feature-split-image"><Image src="/images/pexels-young-student-14011470.jpg" alt="Young learner writing in a notebook at home" fill sizes="(max-width: 700px) 100vw, 45vw" /></div><div><div className="section-kicker"><span className="red-dot" /> CONTACT US</div><h2>We are ready to listen.</h2><p>Send us questions about enrollment or learning, ask for technical help, or tell us about a complaint. Give us enough detail to understand what happened and how to reach you.</p><p>You can also email us at <a href="mailto:prevailersacademiastarltd@gmail.com">prevailersacademiastarltd@gmail.com</a> or call <a href="tel:+2348135007319">+234 813 500 7319</a>.</p></div></section>
    <section className="enroll-section page-width"><div className="enroll-side"><div className="section-kicker"><span className="red-dot" /> SEND A MESSAGE</div><h2>How can<br /><em>we help?</em></h2><p>The form prepares an email in your email app. Please send it to complete your request.</p></div><ContactForm kind="support" /></section>
  </main>;
}
