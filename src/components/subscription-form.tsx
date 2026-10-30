"use client";

import { useState } from "react";

export function SubscriptionForm() {
  const [submitted, setSubmitted] = useState(false);
  // The dialog method prevents native network submission, even without JavaScript.
  return <form method="dialog" className="subscription-form" onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }}>
    <label className="sr-only" htmlFor="subscription-email">Your Email</label>
    <input id="subscription-email" type="email" name="email" placeholder="Your Email" autoComplete="email" required onChange={() => setSubmitted(false)} />
    <button type="submit" className="button">Subscribe Now</button>
    <p>Subscriptions are not submitted from this form. Please contact us by email.</p>
    {submitted && <p className="form-status" role="status">Subscription not submitted. Please contact us by email.</p>}
  </form>;
}
