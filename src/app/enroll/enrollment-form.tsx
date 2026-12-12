"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import FormSelect from "../form-select";

const subjectOptions = [
  "Mathematics", "English language", "Literacy & writing", "Statistics", "Biology",
  "Chemistry", "Physics", "Basic science", "Computer science", "Programming",
  "Web design", "Content creation", "Video editing", "Graphics & AI graphics",
  "Music", "Exam preparation", "Study skills", "Other / not sure yet",
];

export default function EnrollmentForm() {
  const [subjects, setSubjects] = useState<string[]>([]);
  const [stage, setStage] = useState("");
  const [stageError, setStageError] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [subjectError, setSubjectError] = useState("");
  const [message, setMessage] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const stageTriggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("subject");
    if (!requested || !subjectOptions.includes(requested)) return;
    const timer = window.setTimeout(() => setSubjects([requested]), 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    function handlePointerDown(event: PointerEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) setIsOpen(false);
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    }
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  function toggleSubject(subject: string) {
    setSubjects((current) => current.includes(subject)
      ? current.filter((item) => item !== subject)
      : [...current, subject]);
    setSubjectError("");
    setMessage("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    if (!stage) {
      setStageError("Choose a learner stage.");
      stageTriggerRef.current?.focus();
      return;
    }
    if (subjects.length === 0) {
      setSubjectError("Choose at least one subject.");
      setIsOpen(true);
      triggerRef.current?.focus();
      return;
    }
    setMessage("Not sent yet. Online submissions will be available when the enquiry service is connected.");
  }

  const subjectSummary = subjects.length === 0
    ? "Choose subjects"
    : subjects.length === 1
      ? subjects[0]
      : `${subjects.length} subjects selected`;

  return <form className="enroll-form" onSubmit={handleSubmit} onChange={() => setMessage("")}>
    {subjects.map((subject) => <input key={subject} type="hidden" name="subjects" value={subject} />)}
    <h2>Enrollment enquiry</h2>
    <p>Fields marked * are required.</p>
    <div className="form-grid">
      <label>Parent or guardian name *<input name="contactName" type="text" autoComplete="name" maxLength={100} required placeholder="Your full name" /></label>
      <label>Email address *<input name="email" type="email" autoComplete="email" maxLength={150} required placeholder="you@example.com" /></label>
      <label>Phone number<input name="phone" type="tel" autoComplete="tel" maxLength={30} placeholder="Optional" /></label>
      <FormSelect label="Learner's stage *" name="stage" placeholder="Select a stage" options={["Primary school", "Secondary school", "Post-secondary", "Adult learner", "Other"]} value={stage} error={stageError} triggerRef={stageTriggerRef} onChange={(nextStage) => { setStage(nextStage); setStageError(""); setMessage(""); }} />
      <div className="form-subject-field full">
        <span id="subject-label">Subjects of interest *</span>
        <div className="subject-dropdown" ref={dropdownRef}>
          <button ref={triggerRef} className={`subject-trigger${subjectError ? " has-error" : ""}`} type="button" aria-labelledby="subject-label subject-summary" aria-expanded={isOpen} aria-controls="subject-options" aria-describedby={subjectError ? "subject-error" : "subject-hint"} onClick={() => setIsOpen((open) => !open)}>
            <span id="subject-summary" className={subjects.length ? "" : "subject-placeholder"}>{subjectSummary}</span>
            <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="m4 7 6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <div id="subject-options" className="subject-options" role="group" aria-label="Choose subjects" hidden={!isOpen}>
            {subjectOptions.map((subject) => <label className="subject-option" key={subject}>
              <input type="checkbox" checked={subjects.includes(subject)} onChange={() => toggleSubject(subject)} />
              <span>{subject}</span>
            </label>)}
          </div>
        </div>
        {subjectError ? <small id="subject-error" className="subject-error">{subjectError}</small> : <small id="subject-hint" className="subject-hint">Select all that apply.</small>}
      </div>
      <label className="full">What would you like help with?<textarea name="goals" rows={5} maxLength={500} placeholder="Tell us a little about your learning goals (optional)" /></label>
    </div>
    <label className="form-consent"><input type="checkbox" name="consent" value="yes" required /><span>I agree to be contacted about this enrollment enquiry. *</span></label>
    <div className="form-submit-row"><button className="button button-dark" type="submit">Send <span aria-hidden="true">↗</span></button></div>
    <div className="form-status" role="status" aria-live="polite">{message}</div>
  </form>;
}
