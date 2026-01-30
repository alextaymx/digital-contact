import {
  Github,
  Linkedin,
  Twitter,
  Instagram,
  Mail,
  Phone,
  Globe,
  type LucideIcon,
} from "lucide-react"

export interface SocialLink {
  name: string
  url: string
  icon: LucideIcon
}

export interface ContactButton {
  label: string
  url: string
  icon: LucideIcon
  type: "email" | "phone" | "link"
}

export interface Company {
  name: string
  logo: string
  url: string
  description: string
}

export interface Profile {
  name: string
  title: string
  bio: string
  avatar: string
  company: Company
  socialLinks: SocialLink[]
  contactButtons: ContactButton[]
}

export const profile: Profile = {
  name: "John Doe",
  title: "Software Engineer",
  bio: "Building digital experiences that make a difference. Passionate about clean code and beautiful design.",
  avatar: "/avatar.svg",
  company: {
    name: "Acme Corporation",
    logo: "/company-logo.svg",
    url: "https://example.com",
    description: "Innovative solutions for modern businesses",
  },
  socialLinks: [
    {
      name: "GitHub",
      url: "https://github.com",
      icon: Github,
    },
    {
      name: "LinkedIn",
      url: "https://linkedin.com",
      icon: Linkedin,
    },
    {
      name: "Twitter",
      url: "https://twitter.com",
      icon: Twitter,
    },
    {
      name: "Instagram",
      url: "https://instagram.com",
      icon: Instagram,
    },
  ],
  contactButtons: [
    {
      label: "Email Me",
      url: "mailto:hello@example.com",
      icon: Mail,
      type: "email",
    },
    {
      label: "Call Me",
      url: "tel:+1234567890",
      icon: Phone,
      type: "phone",
    },
    {
      label: "Visit Website",
      url: "https://example.com",
      icon: Globe,
      type: "link",
    },
  ],
}
