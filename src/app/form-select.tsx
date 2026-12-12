"use client";

import { useEffect, useId, useRef, useState, type RefObject } from "react";

type FormSelectProps = {
  label: string;
  name: string;
  placeholder: string;
  options: readonly string[];
  value: string;
  onChange: (value: string) => void;
  error?: string;
  triggerRef?: RefObject<HTMLButtonElement | null>;
};

export default function FormSelect({ label, name, placeholder, options, value, onChange, error, triggerRef }: FormSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const id = useId();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const localTriggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (!isOpen) return;
    function handlePointerDown(event: PointerEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) setIsOpen(false);
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        localTriggerRef.current?.focus();
      }
    }
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  function choose(option: string) {
    onChange(option);
    setIsOpen(false);
    localTriggerRef.current?.focus();
  }

  function focusOption(index: number) {
    window.requestAnimationFrame(() => optionRefs.current[index]?.focus());
  }

  return <div className="form-subject-field form-select-field">
    <span id={`${id}-label`}>{label}</span>
    <input type="hidden" name={name} value={value} />
    <div className="subject-dropdown" ref={dropdownRef} onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setIsOpen(false);
    }}>
      <button
        ref={(node) => { localTriggerRef.current = node; if (triggerRef) triggerRef.current = node; }}
        className={`subject-trigger${error ? " has-error" : ""}`}
        type="button"
        aria-labelledby={`${id}-label ${id}-summary`}
        aria-expanded={isOpen}
        aria-controls={`${id}-options`}
        aria-describedby={error ? `${id}-error` : undefined}
        onClick={() => setIsOpen((open) => !open)}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            setIsOpen(true);
            focusOption(event.key === "ArrowDown" ? 0 : options.length - 1);
          }
        }}
      >
        <span id={`${id}-summary`} className={value ? "" : "subject-placeholder"}>{value || placeholder}</span>
        <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="m4 7 6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
      <div id={`${id}-options`} className="subject-options" role="group" aria-label={label} hidden={!isOpen}>
        {options.map((option, index) => <button
          key={option}
          ref={(node) => { optionRefs.current[index] = node; }}
          type="button"
          className="form-select-option"
          aria-pressed={value === option}
          onClick={() => choose(option)}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown" || event.key === "ArrowUp") {
              event.preventDefault();
              focusOption((index + (event.key === "ArrowDown" ? 1 : options.length - 1)) % options.length);
            }
            if (event.key === "Home" || event.key === "End") {
              event.preventDefault();
              focusOption(event.key === "Home" ? 0 : options.length - 1);
            }
          }}
        >{option}<span aria-hidden="true">{value === option ? "✓" : ""}</span></button>)}
      </div>
    </div>
    {error && <small id={`${id}-error`} className="subject-error">{error}</small>}
  </div>;
}
