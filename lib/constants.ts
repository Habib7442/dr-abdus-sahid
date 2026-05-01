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
  phone: "+91 9615149317",
  whatsapp: "919615149317",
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
  { label: "Blogs", href: "/blogs" },
  { label: "Contact", href: "/contact" },
] as const;

export const socialLinks = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/abdus.sahid.9/",
    icon: "/social-icons/facebook.png",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/dr-abdus-sahid-20463140/",
    icon: "/social-icons/linkedin.png",
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/919615149317",
    icon: "/social-icons/whatsapp.png",
  },
] as const;

export const credentials = [
  "BHMS",
  "MD (Hom.)",
  "11+ Years",
  "5 Languages",
  "Niramoy Health Care",
] as const;
