"use client";

import { useState } from "react";
import { Icon } from "@/components/icon";
import { Reveal } from "@/components/reveal";

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  return <section className="contact-section section-spacing" id="contact" aria-labelledby="contact-title">
    <div className="site-container contact-grid">
      <Reveal className="contact-form-panel" direction="left">
        <h2>Leave a message</h2>
        {/* The dialog method prevents native network submission, even without JavaScript. */}
        <form method="dialog" onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }} onChange={() => setSubmitted(false)}>
          <div className="contact-fields">
            <label><span className="sr-only">Name</span><input name="name" placeholder="Name" autoComplete="name" required /></label>
            <label><span className="sr-only">Email</span><input type="email" name="email_id" placeholder="Email" autoComplete="email" required /></label>
            <label><span className="sr-only">Subject</span><input name="subject" placeholder="Subject" required /></label>
            <label><span className="sr-only">Phone</span><input type="tel" name="phone" placeholder="Phone" autoComplete="tel" required /></label>
          </div>
          <label><span className="sr-only">Comment</span><textarea name="message" placeholder="Comment" required /></label>
          <button type="submit" className="button">Send Message</button>
          <noscript><p className="form-status">Messages are not sent from this form. Please contact us by phone or email.</p></noscript>
          {submitted && <p className="form-status" role="status">Message not sent. Please contact us by phone or email.</p>}
        </form>
      </Reveal>
      <Reveal className="contact-information" direction="right">
        <h2 className="section-tagline" id="contact-title">GET IN TOUCH</h2>
        <h3 className="section-title">Transform your IT infrastructure with industry-leading solutions</h3>
        <p>Connect with us for premier IT solutions and services that set the standard in the industry. Our expert team offers advanced technology and dedicated support for optimal performance and security.</p>
        <ul className="contact-details">
          <li><Icon name="location" /><p>4B-101, Ecospace Business Park,<br />Newtown, Kolkata 700160, India</p></li>
          <li><Icon name="mail" /><a href="mailto:sales@macawasinfotech.com">sales@macawasinfotech.com</a></li>
          <li><Icon name="phone" /><p><a href="tel:+919830060984">+91 98300 60984</a> / <a href="tel:+918017022422">+91 80170 22422</a></p></li>
          <li><Icon name="clock" /><p>10:00AM - 06:00PM IST</p></li>
        </ul>
      </Reveal>
    </div>
  </section>;
}
