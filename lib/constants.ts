// ────────────────────────────────────────────────────────────
// Site-wide constants — single source of truth
// ────────────────────────────────────────────────────────────

export const siteConfig = {
  name: "Dr. Abdus Sahid",
  shortName: "Dr. Sahid",
  tagline: "Classical Homeopathy · Silchar, Assam",
  description:
    "Classical homeopathic physician in Silchar, Assam, with 11+ years of practice at Niramoy Health Care.",
  url: "https://drabdussahid.com",
  phone: "+91-XXXXXXXXXX", // {{OWNER_TO_CONFIRM}}
  whatsapp: "91XXXXXXXXXX", // {{OWNER_TO_CONFIRM}}
  email: "contact@drabdussahid.com",
  address: "Niramoy Health Care, Silchar, Cachar, Assam",
} as const;

export interface NavItem {
  label: string;
  href: string;
}

export const navLinks: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Approach", href: "/approach" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Journal", href: "/journal" },
  { label: "Contact", href: "/contact" },
] as const;

export const socialLinks = [
  { label: "Facebook", href: "https://facebook.com/", icon: "/social-icons/facebook.png" },
  { label: "Instagram", href: "https://instagram.com/abdus.sahid", icon: "/social-icons/instagram.png" },
  { label: "LinkedIn", href: "https://linkedin.com/in/dr-abdus-sahid-20463140", icon: "/social-icons/linkedin.png" },
  { label: "WhatsApp", href: "https://wa.me/91XXXXXXXXXX", icon: "/social-icons/whatsapp.png" },
  { label: "X", href: "https://x.com/", icon: "/social-icons/X.png" },
] as const;

export const credentials = [
  "BHMS",
  "MD (Hom.)",
  "11+ Years",
  "5 Languages",
  "Niramoy Health Care",
] as const;
