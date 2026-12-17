import { socialLinks } from "@/lib/site-content";
import Image from "next/image";

export function SocialLinks({ className = "" }: { className?: string }) {
  return <div className={`social-links ${className}`}>
    {socialLinks.map(({ name, icon, href }) => {
      const asset = icon === "x" ? "twitter" : icon;
      const light = className.includes("footer-social");
      return <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={name}>
        <Image className="social-primary" src={`/assets/images/icon/${asset}${light ? "" : "1"}.png`} alt="" width={15} height={15} />
        <Image className="social-hover" src={`/assets/images/icon/${asset}${light ? "1" : ""}.png`} alt="" width={15} height={15} />
      </a>;
    })}
  </div>;
}
