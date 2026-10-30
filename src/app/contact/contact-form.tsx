"use client";

import { useState, type FormEvent } from "react";
import styles from "./contact.module.css";

type Feedback = "error" | "ready" | null;

export function ContactForm() {
  const [feedback, setFeedback] = useState<Feedback>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;

    for (const name of ["name", "subject", "message"]) {
      const field = form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement;
      field.setCustomValidity(field.value.trim() ? "" : "Please complete this field.");
    }

    const phone = form.elements.namedItem("phone") as HTMLInputElement;
    const digits = phone.value.replace(/\D/g, "");
    const validPhone = /^[+\d\s().-]+$/.test(phone.value) && digits.length >= 7 && digits.length <= 15;
    phone.setCustomValidity(validPhone ? "" : "Please enter a valid phone number with 7 to 15 digits.");

    if (!form.reportValidity()) {
      setFeedback("error");
      return;
    }

    // Validation is local only. Keep the draft and never imply delivery or storage.
    setFeedback("ready");
  }

  return (
    <>
      <h2 id="message-form-title">Leave a message</h2>
      {/* The dialog method prevents native network submission, even without JavaScript. */}
      <form
        method="dialog"
        aria-labelledby="message-form-title"
        onSubmit={handleSubmit}
        onInvalid={() => setFeedback("error")}
        onInput={(event) => {
          const field = event.target;
          if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) {
            field.setCustomValidity("");
          }
          setFeedback(null);
        }}
      >
        <div className="contact-fields">
          <label>
            <span className="sr-only">Name</span>
            <input name="name" placeholder="Name" autoComplete="name" required />
          </label>
          <label>
            <span className="sr-only">Email</span>
            <input type="email" name="email_id" placeholder="Email" autoComplete="email" required />
          </label>
          <label>
            <span className="sr-only">Subject</span>
            <input name="subject" placeholder="Subject" required />
          </label>
          <label>
            <span className="sr-only">Phone</span>
            <input type="tel" name="phone" placeholder="Phone" autoComplete="tel" required />
          </label>
        </div>
        <label>
          <span className="sr-only">Message</span>
          <textarea name="message" placeholder="We’re Just a Message Away." required />
        </label>
        <button name="SendDetails" type="submit" className="button">Send Message</button>
        <noscript>
          <p className={styles.feedback}>
            Messages are not sent from this form. Please contact us by{" "}
            <a href="mailto:sales@macawasinfotech.com">email</a> or{" "}
            <a href="tel:+919830060984">phone</a>.
          </p>
        </noscript>
        {feedback === "error" && (
          <p className={`${styles.feedback} ${styles.error}`} role="alert">
            Please review the highlighted field and complete all required details.
          </p>
        )}
        {feedback === "ready" && (
          <p className={`${styles.feedback} ${styles.ready}`} role="status">
            Your details are valid. Your message has not been sent. Please contact us by{" "}
            <a href="mailto:sales@macawasinfotech.com">email</a> or{" "}
            <a href="tel:+919830060984">phone</a>.
          </p>
        )}
      </form>
    </>
  );
}
