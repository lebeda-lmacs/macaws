import { socialLinks } from "@/lib/site-content";
import { Icon } from "./icon";

export function SocialLinks({ className = "" }: { className?: string }) {
  return <div className={`social-links ${className}`}>
    {socialLinks.map(({ name, icon, href }) => <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={name}><Icon name={icon} /></a>)}
  </div>;
}
