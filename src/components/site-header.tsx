"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { assets, navigation } from "@/lib/site-content";
import { Icon } from "./icon";
import { SocialLinks } from "./social-links";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [mobileResourcesOpen, setMobileResourcesOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const resources = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 130);
    const frame = requestAnimationFrame(update);
    window.addEventListener("scroll", update, { passive: true });
    const closeOutside = (event: PointerEvent) => {
      if (!resources.current?.contains(event.target as Node)) setResourcesOpen(false);
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      document.removeEventListener("pointerdown", closeOutside);
      document.body.style.overflow = "";
    };
  }, []);

  function closeMobile() {
    dialog.current?.close();
    document.body.style.overflow = "";
    setMobileResourcesOpen(false);
    menuButton.current?.focus();
  }

  return <>
    <header className={`site-header ${scrolled ? "is-scrolled" : ""} ${pathname !== "/" ? "is-inner-page" : ""}`}>
      <div className="header-inner">
        <Link className="site-logo" href="/" aria-label="Macaws Infotech home"><Image src={assets.logo} alt="Macaws Infotech — logo placeholder" width={215} height={47} preload /></Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          <ul>
            {navigation.map((item) => "children" in item ? <li key={item.label} ref={resources} className="nav-dropdown" onMouseEnter={() => setResourcesOpen(true)} onMouseLeave={() => setResourcesOpen(false)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setResourcesOpen(false); }} onKeyDown={(event) => { if (event.key === "Escape") { setResourcesOpen(false); resources.current?.querySelector("button")?.focus(); } }}>
              <button type="button" aria-expanded={resourcesOpen} aria-controls="resources-menu" onClick={() => setResourcesOpen(!resourcesOpen)}>{item.label}</button>
              <ul id="resources-menu" className="dropdown-menu" hidden={!resourcesOpen}>
                {item.children.map((child) => <li key={child.label}><Link href={child.href} target={child.href.endsWith(".pdf") ? "_blank" : undefined} rel={child.href.endsWith(".pdf") ? "noopener noreferrer" : undefined} onClick={() => setResourcesOpen(false)}>{child.label}</Link></li>)}
              </ul>
            </li> : <li key={item.label}><Link href={item.href} aria-current={item.href === pathname ? "page" : undefined}>{item.label}</Link></li>)}
          </ul>
        </nav>
        <button className="mobile-menu-button" ref={menuButton} type="button" aria-label="Open navigation" aria-haspopup="dialog" onClick={() => { dialog.current?.showModal(); document.body.style.overflow = "hidden"; }}><Icon name="menu" /></button>
        <SocialLinks className="header-social" />
      </div>
    </header>
    <dialog ref={dialog} className="mobile-nav" aria-label="Mobile navigation" onCancel={closeMobile} onClose={() => { document.body.style.overflow = ""; }} onClick={(event) => { if (event.target === event.currentTarget && event.clientX > event.currentTarget.getBoundingClientRect().right) closeMobile(); }}>
      <button type="button" className="mobile-close" aria-label="Close navigation" onClick={closeMobile}><Icon name="close" /></button>
      <Link href="/" onClick={closeMobile}><Image src={assets.logo} alt="Macaws Infotech — logo placeholder" width={143} height={31} /></Link>
      <nav aria-label="Mobile main navigation"><ul>
        {navigation.map((item) => <li key={item.label}>{"children" in item ? <>
          <button type="button" className="mobile-resource-toggle" aria-expanded={mobileResourcesOpen} aria-controls="mobile-resources" onClick={() => setMobileResourcesOpen(!mobileResourcesOpen)}>{item.label}<span aria-hidden="true">{mobileResourcesOpen ? "−" : "+"}</span></button>
          <ul id="mobile-resources" className="mobile-submenu" hidden={!mobileResourcesOpen}>{item.children.map((child) => <li key={child.label}><Link href={child.href} target={child.href.endsWith(".pdf") ? "_blank" : undefined} rel={child.href.endsWith(".pdf") ? "noopener noreferrer" : undefined} onClick={closeMobile}>{child.label}</Link></li>)}</ul>
        </> : <Link href={item.href} onClick={closeMobile}>{item.label}</Link>}</li>)}
      </ul></nav>
      <div className="mobile-contact"><a href="mailto:sales@macawasinfotech.com"><Icon name="mail" />sales@macawasinfotech.com</a><a href="tel:+9103323242727"><Icon name="phone" />+91-(033)-23242727</a></div>
      <SocialLinks />
    </dialog>
  </>;
}
