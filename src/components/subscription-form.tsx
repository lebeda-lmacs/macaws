"use client";

import { useState } from "react";

export function SubscriptionForm() {
  const [submitted, setSubmitted] = useState(false);
  return <form className="subscription-form" onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }}>
    <label className="sr-only" htmlFor="subscription-email">Your Email</label>
    <input id="subscription-email" type="email" name="email" placeholder="Your Email" autoComplete="email" required onChange={() => setSubmitted(false)} />
    <button type="submit" className="button">Subscribe Now</button>
    <p>Stay always in touch! Subscribe for mailer.</p>
    {submitted && <p className="form-status" role="status">Subscription not submitted. Please contact us by email.</p>}
  </form>;
}
