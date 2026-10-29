import type { CSSProperties } from "react";
import type { IconType } from "react-icons";
import { FaFacebookF, FaLinkedinIn, FaWhatsapp, FaXTwitter } from "react-icons/fa6";
import {
  FiActivity, FiArrowLeft, FiArrowRight, FiArrowUp, FiClock, FiCloud,
  FiCpu, FiFileText, FiGlobe, FiKey, FiLock, FiMail, FiMenu, FiMonitor,
  FiPhone, FiSearch, FiSend, FiServer, FiShare2, FiShield, FiSmartphone,
  FiWifi, FiX,
} from "react-icons/fi";

export type IconName = "left" | "right" | "up" | "close" | "menu" | "mail" | "phone" | "location" | "clock" | "search" | "whatsapp" | "linkedin" | "facebook" | "x" | "shield" | "monitor" | "cloud" | "key" | "smartphone" | "server" | "wifi" | "globe" | "share" | "activity" | "cpu" | "lock" | "file";

const icons: Record<IconName, IconType> = {
  left: FiArrowLeft,
  right: FiArrowRight,
  up: FiArrowUp,
  close: FiX,
  menu: FiMenu,
  mail: FiMail,
  phone: FiPhone,
  location: FiSend,
  clock: FiClock,
  search: FiSearch,
  whatsapp: FaWhatsapp,
  linkedin: FaLinkedinIn,
  facebook: FaFacebookF,
  x: FaXTwitter,
  shield: FiShield,
  monitor: FiMonitor,
  cloud: FiCloud,
  key: FiKey,
  smartphone: FiSmartphone,
  server: FiServer,
  wifi: FiWifi,
  globe: FiGlobe,
  share: FiShare2,
  activity: FiActivity,
  cpu: FiCpu,
  lock: FiLock,
  file: FiFileText,
};

const filledIcons = new Set<IconName>(["whatsapp", "linkedin", "facebook", "x"]);

export function Icon({ name, className, style }: { name: IconName; className?: string; style?: CSSProperties }) {
  const Component = icons[name];
  return <Component aria-hidden="true" focusable="false" size={24} strokeWidth={filledIcons.has(name) ? 0 : 1.6} className={className} style={style} />;
}
