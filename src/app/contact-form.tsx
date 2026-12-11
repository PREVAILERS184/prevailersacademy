"use client";

import { useState, type FormEvent } from "react";

const email = "prevailersacademiastarltd@gmail.com";

export default function ContactForm({ kind }: { kind: "tutor" | "support" }) {
  const [prepared, setPrepared] = useState(false);
  const tutor = kind === "tutor";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const fields = new FormData(form);
    const subject = tutor ? "Tutor application enquiry" : `Help and support: ${fields.get("topic")}`;
    const lines = [
      tutor ? "Tutor interest — Prevailers Academia Star Ltd" : "Help and support — Prevailers Academia Star Ltd",
      "",
      `Name: ${fields.get("name")}`,
      `Email: ${fields.get("email")}`,
      `Phone: ${fields.get("phone") || "Not provided"}`,
      tutor ? `Subjects and levels: ${fields.get("subjects")}` : `Topic: ${fields.get("topic")}`,
      tutor ? `Experience and availability: ${fields.get("details")}` : `Message: ${fields.get("details")}`,
    ];
    setPrepared(true);
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
  }

  return <form className="enroll-form" onSubmit={handleSubmit}>
    <h2>{tutor ? "Tutor enquiry" : "Contact support"}</h2>
    <p>Fields marked * are required.</p>
    <div className="form-grid">
      <label>Your name *<input name="name" type="text" autoComplete="name" maxLength={100} required /></label>
      <label>Email address *<input name="email" type="email" autoComplete="email" maxLength={150} required /></label>
      <label>Phone number<input name="phone" type="tel" autoComplete="tel" maxLength={30} placeholder="Optional" /></label>
      {tutor ? <label>Subjects and levels *<input name="subjects" type="text" maxLength={160} required placeholder="e.g. Mathematics, secondary school" /></label> : <label>How can we help? *<select name="topic" required defaultValue=""><option value="" disabled>Choose a topic</option><option>Enrollment question</option><option>Class or learning support</option><option>Complaint or feedback</option><option>Technical help</option><option>Other</option></select></label>}
      <label className="full">{tutor ? "Tell us about your experience and availability *" : "Your message *"}<textarea name="details" rows={6} maxLength={1500} required placeholder={tutor ? "Your teaching background, online tutoring experience, and when you are available" : "Describe your question or concern so we can help"} /></label>
    </div>
    <label className="form-consent"><input type="checkbox" required /><span>I agree to be contacted about this {tutor ? "tutor enquiry" : "support request"}. *</span></label>
    <div className="form-submit-row"><button className="button button-dark" type="submit">Prepare email <span aria-hidden="true">↗</span></button><p>Your email app will open. Please send the prepared message to complete your request.</p></div>
    <div className="form-status" role="status" aria-live="polite">{prepared && <>If your email app did not open, write to <a href={`mailto:${email}`}>{email}</a>.</>}</div>
  </form>;
}
