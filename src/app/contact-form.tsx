"use client";

import { useRef, useState, type FormEvent } from "react";
import FormSelect from "./form-select";

const supportTopics = ["Enrollment question", "Class or learning support", "Complaint or feedback", "Technical help", "Other"];

export default function ContactForm({ kind }: { kind: "tutor" | "support" }) {
  const [message, setMessage] = useState("");
  const [topic, setTopic] = useState("");
  const [topicError, setTopicError] = useState("");
  const topicTriggerRef = useRef<HTMLButtonElement>(null);
  const tutor = kind === "tutor";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    if (!tutor && !topic) {
      setTopicError("Choose a topic.");
      topicTriggerRef.current?.focus();
      return;
    }
    setMessage("Not sent yet. Online submissions will be available when the enquiry service is connected.");
  }

  return <form className="enroll-form" onSubmit={handleSubmit} onChange={() => setMessage("")}>
    <h2>{tutor ? "Tutor enquiry" : "Contact support"}</h2>
    <p>Fields marked * are required.</p>
    <div className="form-grid">
      <label>Your name *<input name="name" type="text" autoComplete="name" maxLength={100} required /></label>
      <label>Email address *<input name="email" type="email" autoComplete="email" maxLength={150} required /></label>
      <label>Phone number<input name="phone" type="tel" autoComplete="tel" maxLength={30} placeholder="Optional" /></label>
      {tutor ? <label>Subjects and levels *<input name="subjects" type="text" maxLength={160} required placeholder="e.g. Mathematics, secondary school" /></label> : <FormSelect label="How can we help? *" name="topic" placeholder="Choose a topic" options={supportTopics} value={topic} error={topicError} triggerRef={topicTriggerRef} onChange={(nextTopic) => { setTopic(nextTopic); setTopicError(""); setMessage(""); }} />}
      <label className="full">{tutor ? "Tell us about your experience and availability *" : "Your message *"}<textarea name="details" rows={6} maxLength={1500} required placeholder={tutor ? "Your teaching background, online tutoring experience, and when you are available" : "Describe your question or concern so we can help"} /></label>
    </div>
    <label className="form-consent"><input type="checkbox" required /><span>I agree to be contacted about this {tutor ? "tutor enquiry" : "support request"}. *</span></label>
    <div className="form-submit-row"><button className="button button-dark" type="submit">Send <span aria-hidden="true">↗</span></button></div>
    <div className="form-status" role="status" aria-live="polite">{message}</div>
  </form>;
}
