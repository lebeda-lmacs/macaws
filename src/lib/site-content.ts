export const navigation = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Industries", href: "/industries" },
  { label: "Technology Solutions", href: "/solutions", disabled: true },
  { label: "Services", href: "/services", disabled: true },
  {
    label: "Resources",
    children: [
      { label: "Corporate Profile", href: "/downloads/corporate-profile.pdf" },
      { label: "Media", href: "/media" },
      { label: "Technology Partners", href: "/technology-partners" },
    ],
  },
  { label: "Career", href: "/career", disabled: true },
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

// Original filenames and paths verified against the legacy PHP sources.
export const assets = {
  logo: "/assets/images/resources/logo-1.png",
  mobileLogo: "/assets/images/resources/logo-2.png",
  heroSlides: [null, "/videos/slider1.jpg", "/videos/slider2.jpg"],
  heroVideo: "/videos/Macaw1.mp4",
  heroMobileVideo: "/videos/macaw-hero-mobile.mp4",
  heroPoster: "/videos/macaw-hero-poster.webp",
  video: "/assets/videos/corporate-video.mp4",
  videoPoster: "/assets/images/resources/corporate-video.jpg",
  featureBanner: "/assets/images/resources/why-choose-us.jpg",
  serviceDiagram: "/assets/images/resources/welcome-one-img-1.png",
  serviceDiagramFull: "/assets/images/resources/welcome-one-img-2.png",
  partnerDirectory: "/assets/images/partners",
};
