"use client";

import { useState, type FormEvent } from "react";
import styles from "@/components/remaining/pages.module.css";

type Field = "name" | "email" | "phone" | "subject" | "resume" | "message";
type Errors = Partial<Record<Field, string>>;

export function CareerForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"ready" | "error" | null>(null);
  const [checking, setChecking] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const next: Errors = {};
    for (const field of ["name", "email", "phone", "subject", "message"] as const) {
      if (!String(data.get(field) ?? "").trim()) next[field] = `Please enter your ${field}.`;
    }
    const email = form.elements.namedItem("email") as HTMLInputElement;
    if (!next.email && email.validity.typeMismatch) next.email = "Please enter a valid email address.";
    if (!next.phone && !/^[0-9]{10}$/.test(String(data.get("phone")))) next.phone = "Please enter your 10-digit mobile no.";
    const resume = data.get("resume");
    if (!(resume instanceof File) || !resume.name) next.resume = "Please upload your CV as a PDF.";
    else if (!/\.pdf$/i.test(resume.name) || (resume.type && resume.type !== "application/pdf")) next.resume = "Sorry, only PDF files are allowed.";
    else if (resume.size > 5_000_000) next.resume = "Sorry, your file is too large. The maximum size is 5 MB.";
    else {
      setChecking(true);
      try {
        const header = await resume.slice(0, 5).text();
        if (header !== "%PDF-") next.resume = "Please choose a valid PDF file.";
      } catch {
        next.resume = "The file could not be read. Please select your PDF again.";
      } finally { setChecking(false); }
    }
    setErrors(next);
    if (Object.keys(next).length) {
      setStatus("error");
      (form.elements.namedItem(Object.keys(next)[0]) as HTMLElement | null)?.focus();
      return;
    }
    setStatus("ready");
  }

  function error(field: Field) {
    return errors[field] ? <span className={styles.fieldError} id={`career-${field}-error`}>{errors[field]}</span> : null;
  }

  return <div className={styles.formPanel}>
    <h2>Leave a message</h2>
    <form method="post" noValidate onSubmit={submit} onChange={() => setStatus(null)}>
      <div className={styles.formGrid}>
        {([
          { name: "name", label: "Name", type: "text", autoComplete: "name" },
          { name: "email", label: "Email", type: "email", autoComplete: "email" },
          { name: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
          { name: "subject", label: "Subject", type: "text", autoComplete: "off" },
        ] as const).map((field) => <label key={field.name} className={styles.formField}>
          <span className="sr-only">{field.label}</span>
          <input name={field.name} type={field.type} autoComplete={field.autoComplete} placeholder={field.label} required pattern={field.name === "phone" ? "[0-9]{10}" : undefined} inputMode={field.name === "phone" ? "numeric" : undefined} aria-invalid={Boolean(errors[field.name])} aria-describedby={errors[field.name] ? `career-${field.name}-error` : undefined} />
          {error(field.name)}
        </label>)}
        <label className={`${styles.formField} ${styles.fullWidth}`}>
          <span className="sr-only">Resume</span>
          <input name="resume" type="file" accept=".pdf,application/pdf" title="Upload Your CV" required aria-invalid={Boolean(errors.resume)} aria-describedby={`career-resume-help${errors.resume ? " career-resume-error" : ""}`} />
          <span id="career-resume-help" className={styles.fieldHelp}>Resume: PDF only, maximum 5 MB.</span>
          {error("resume")}
        </label>
        <label className={`${styles.formField} ${styles.fullWidth}`}>
          <span className="sr-only">Message</span>
          <textarea name="message" placeholder="Get in touch, drop us a line." required aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "career-message-error" : undefined} />
          {error("message")}
        </label>
      </div>
      <button type="submit" className="button" disabled={checking}>{checking ? "Checking resume…" : "Send Message"}</button>
      {status && <p role={status === "error" ? "alert" : "status"} className={`${styles.feedback} ${status === "error" ? styles.feedbackError : ""}`}>
        {status === "error" ? "Please correct the highlighted fields and try again." : "Your application passed validation. Nothing has been sent or uploaded; online applications are not connected yet. Your details remain in this form."}
      </p>}
    </form>
  </div>;
}
