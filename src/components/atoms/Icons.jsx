/**
 * Centralized icon exports from lucide-react.
 * Use size/className for consistency; wrap in motion for hover/scroll effects where needed.
 */
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  Send,
  Home,
  User,
  Sparkles,
  FolderKanban,
  Briefcase,
  X,
} from "lucide-react";

const size = 18;
const sizeNav = 16;
const sizeSocial = 20;

export const NavIcons = {
  hero: Home,
  about: User,
  skills: Sparkles,
  projects: FolderKanban,
  experience: Briefcase,
  contact: Mail,
};

export function IconGitHub({ className = "", size: s = sizeSocial }) {
  return <Github size={s} className={className} aria-hidden />;
}

export function IconLinkedIn({ className = "", size: s = sizeSocial }) {
  return <Linkedin size={s} className={className} aria-hidden />;
}

export function IconMail({ className = "", size: s = size }) {
  return <Mail size={s} className={className} aria-hidden />;
}

export function IconPhone({ className = "", size: s = size }) {
  return <Phone size={s} className={className} aria-hidden />;
}

export function IconMapPin({ className = "", size: s = size }) {
  return <MapPin size={s} className={className} aria-hidden />;
}

export function IconExternalLink({ className = "", size: s = size }) {
  return <ExternalLink size={s} className={className} aria-hidden />;
}

export function IconSend({ className = "", size: s = size }) {
  return <Send size={s} className={className} aria-hidden />;
}

export function IconClose({ className = "", size: s = size }) {
  return <X size={s} className={className} aria-hidden />;
}

export { NavIcons as default, size, sizeNav, sizeSocial };
