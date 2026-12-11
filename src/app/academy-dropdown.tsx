"use client";

import Link from "next/link";
import { useRef, useState, type FocusEvent, type KeyboardEvent } from "react";

const destinations = [
  { href: "/about", label: "About us" },
  { href: "/become-a-tutor", label: "Become a tutor" },
  { href: "/support", label: "Help & support" },
];

export default function AcademyDropdown() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  function handleBlur(event: FocusEvent<HTMLDivElement>) {
    if (!wrapperRef.current?.contains(event.relatedTarget)) setOpen(false);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      setOpen(false);
      triggerRef.current?.focus();
    }
  }

  return <div
    ref={wrapperRef}
    className="nav-dropdown"
    data-open={open}
    onMouseEnter={() => setOpen(true)}
    onMouseLeave={() => setOpen(false)}
    onBlur={handleBlur}
    onKeyDown={handleKeyDown}
  >
    <button ref={triggerRef} type="button" className="nav-dropdown-trigger" aria-expanded={open} aria-controls="academy-dropdown-menu" onClick={() => setOpen(true)}>
      Academy
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
    </button>
    <div id="academy-dropdown-menu" className="nav-dropdown-menu" aria-hidden={!open}>
      {destinations.map((link) => <Link key={link.href} href={link.href} tabIndex={open ? 0 : -1} onClick={(event) => { event.currentTarget.blur(); setOpen(false); }}>{link.label}</Link>)}
    </div>
  </div>;
}
