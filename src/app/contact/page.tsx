import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/icon";
import { Reveal } from "@/components/reveal";
import { ContactForm } from "./contact-form";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Macaws Infotech || Contact Page",
};

export default function ContactPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="contact-page-title">
        <div className="site-container">
          <div className={styles.heroContent}>
            <h1 id="contact-page-title">Contact Us</h1>
            <p>Take the first step to the finest technologies and support. Connect with us.</p>
            <nav className={styles.breadcrumb} aria-label="Breadcrumb">
              <ol>
                <li><Link href="/">Home</Link></li>
                <li aria-hidden="true">{"//"}</li>
                <li aria-current="page">Contact Us</li>
              </ol>
            </nav>
          </div>
        </div>
      </section>

      <section className="contact-section section-spacing" id="contact" aria-labelledby="contact-information-title">
        <div className="site-container contact-grid">
          <Reveal className="contact-form-panel" direction="left">
            <ContactForm />
          </Reveal>
          <Reveal className="contact-information" direction="right">
            <p className="section-tagline">GET IN TOUCH</p>
            <h2 className="section-title" id="contact-information-title">
              Transform your IT infrastructure with industry-leading solutions
            </h2>
            <p>Connect with us for premier IT solutions and services that set the standard in the industry. Our expert team offers advanced technology and dedicated support for optimal performance and security.</p>
            <ul className="contact-details">
              <li>
                <Icon name="location" />
                <p>4B-101, Ecospace Business Park,<br />Newtown, Kolkata 700160, India</p>
              </li>
              <li>
                <Icon name="mail" />
                <a href="mailto:sales@macawasinfotech.com">sales@macawasinfotech.com</a>
              </li>
              <li>
                <Icon name="phone" />
                <p><a href="tel:+919830060984">+91 98300 60984</a> / <a href="tel:+918017022422">+91 80170 22422</a></p>
              </li>
              <li>
                <Icon name="clock" />
                <p>10:00AM - 06:00PM</p>
              </li>
            </ul>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
