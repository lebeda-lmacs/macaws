import Link from "next/link";
import { serviceOfferings } from "@/lib/site-content";
import { SocialLinks } from "./social-links";
import { SubscriptionForm } from "./subscription-form";

export function SiteFooter() {
  return <footer className="site-footer">
    <div className="site-container footer-grid">
      <div className="footer-about">
        <p><strong>MACAWS INFOTECH</strong><br />Macaws Infotech, a leading security solution provider based in Kolkata since 1998, delivers advanced cybersecurity and networking solutions worldwide. Protect your data, IP, and reputation with our proven expertise.</p>
        <h2 className="footer-social-title">Let’s link up on social.</h2>
        <SocialLinks className="footer-social" />
      </div>
      <div><h2>Quick Links</h2><ul className="footer-links">
        <li><Link href="/industries">Industries</Link></li>
        <li><Link href="/#services">Technology Solutions</Link></li>
        <li><Link href="/#service-offerings">Services</Link></li>
        <li><Link href="/career">Career</Link></li>
        <li><Link href="/media">Media</Link></li>
      </ul></div>
      <div><h2>Our Services</h2><ul className="footer-links">{serviceOfferings.map((service) => <li key={service}><Link href="/services">{service}</Link></li>)}</ul></div>
      <div><h2>Subscribe</h2><SubscriptionForm /></div>
    </div>
    <div className="site-container"><div className="footer-bottom">
      <p>Developed and Managed By <a href="https://www.lebeda.co/" target="_blank" rel="noopener noreferrer">LMACS</a></p>
      <div className="footer-legal"><Link href="/privacy-policy">Privacy Policy</Link><span aria-hidden="true">/</span><Link href="/terms-of-service">Terms of Service</Link></div>
    </div></div>
  </footer>;
}
