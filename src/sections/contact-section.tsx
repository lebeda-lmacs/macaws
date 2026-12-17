import { Icon } from "@/components/icon";
import { Reveal } from "@/components/reveal";

export function ContactSection() {
  return <section className="contact-section section-spacing" id="contact" aria-labelledby="contact-title">
    <div className="site-container">
      <Reveal className="contact-information" direction="right">
        <div>
          <h2 className="section-tagline" id="contact-title">GET IN TOUCH</h2>
          <h3 className="section-title">Transform your IT infrastructure with industry-leading solutions</h3>
          <p>Connect with us for premier IT solutions and services that set the standard in the industry. Our expert team offers advanced technology and dedicated support for optimal performance and security.</p>
        </div>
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
