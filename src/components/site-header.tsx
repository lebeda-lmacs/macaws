"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { assets, navigation } from "@/lib/site-content";
import { Icon } from "./icon";
import { SocialLinks } from "./social-links";

// Add labels here as the remaining pages become ready.
const enabledNavigation = new Set(["Home", "About Us"]);

function HeaderNavigationLink({ item, current, onClick }: {
  item: { label: string; href: string };
  current?: boolean;
  onClick?: () => void;
}) {
  if (!enabledNavigation.has(item.label)) {
    return <a role="link" aria-disabled="true" tabIndex={-1}>{item.label}</a>;
  }

  return <Link href={item.href} aria-current={current ? "page" : undefined} target={item.href.endsWith(".pdf") ? "_blank" : undefined} rel={item.href.endsWith(".pdf") ? "noopener noreferrer" : undefined} onClick={onClick}>{item.label}</Link>;
}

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
            {navigation.map((item) => "children" in item ? <li key={item.label} ref={resources} className="nav-dropdown" onMouseEnter={() => { if (enabledNavigation.has(item.label)) setResourcesOpen(true); }} onMouseLeave={() => setResourcesOpen(false)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setResourcesOpen(false); }} onKeyDown={(event) => { if (event.key === "Escape") { setResourcesOpen(false); resources.current?.querySelector("button")?.focus(); } }}>
              <button type="button" disabled={!enabledNavigation.has(item.label)} aria-expanded={resourcesOpen} aria-controls="resources-menu" onClick={() => setResourcesOpen(!resourcesOpen)}>{item.label}</button>
              <ul id="resources-menu" className="dropdown-menu" hidden={!resourcesOpen}>
                {item.children.map((child) => <li key={child.label}><HeaderNavigationLink item={child} onClick={() => setResourcesOpen(false)} /></li>)}
              </ul>
            </li> : <li key={item.label}><HeaderNavigationLink item={item} current={item.href === pathname} /></li>)}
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
          <button type="button" className="mobile-resource-toggle" disabled={!enabledNavigation.has(item.label)} aria-expanded={mobileResourcesOpen} aria-controls="mobile-resources" onClick={() => setMobileResourcesOpen(!mobileResourcesOpen)}>{item.label}<span aria-hidden="true">{mobileResourcesOpen ? "−" : "+"}</span></button>
          <ul id="mobile-resources" className="mobile-submenu" hidden={!mobileResourcesOpen}>{item.children.map((child) => <li key={child.label}><HeaderNavigationLink item={child} onClick={closeMobile} /></li>)}</ul>
        </> : <HeaderNavigationLink item={item} onClick={closeMobile} />}</li>)}
      </ul></nav>
      <div className="mobile-contact"><a href="mailto:sales@macawasinfotech.com"><Icon name="mail" />sales@macawasinfotech.com</a><a href="tel:+9103323242727"><Icon name="phone" />+91-(033)-23242727</a></div>
      <SocialLinks />
    </dialog>
  </>;
}
