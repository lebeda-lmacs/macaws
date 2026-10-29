export const navigation = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Industries", href: "/industries" },
  { label: "Technology Solutions", href: "/#services" },
  { label: "Services", href: "/#service-offerings" },
  {
    label: "Resources",
    children: [
      { label: "Corporate Profile", href: "/downloads/corporate-profile.pdf" },
      { label: "Media", href: "/media" },
    ],
  },
  { label: "Career", href: "/career" },
  { label: "Contact", href: "/contact" },
] as const;

export const serviceOfferings = [
  "Cybersecurity Facility Management",
  "24x7 On Call Services",
  "Routine Assessment and Monitoring",
  "Reducing Attack Surface",
];

export const socialLinks = [
  { name: "LinkedIn", icon: "linkedin", href: "https://www.linkedin.com/company/macaws-infotech" },
  { name: "X (Twitter)", icon: "x", href: "https://www.twitter.com/manasisaha" },
  { name: "Facebook", icon: "facebook", href: "https://www.facebook.com/MacawsInfotech/" },
] as const;

// Replace these paths as the final assets become available.
export const assets = {
  logo: "/placeholders/logo.svg",
  heroSlides: ["/placeholders/hero-1.svg", "/placeholders/hero-2.svg", "/placeholders/hero-3.svg"],
  video: "/videos/placeholder.webm",
  videoPoster: "/placeholders/video.svg",
  featureBanner: "/placeholders/feature.svg",
  serviceDiagram: "/placeholders/services.svg",
  partnerDirectory: "/placeholders/partners",
};
