import usersData from "./users.json"
import seoData from "./seo.json"

export interface Contact {
  email: string
  phone: string
  website: string
}

export interface SocialLink {
  label: string
  href: string
  subtitle: string
}

export interface User {
  name: string
  role: string
  company: string
  bio: string
  avatarUrl: string
  vcfUrl: string
  contact: Contact
  social: SocialLink[]
}

export interface Users {
  [key: string]: User
}

export interface SEOSite {
  name: string
  tagline: string
  url: string
  description: string
  keywords: string[]
  author: string
  openGraph: {
    title: string
    description: string
  }
}

export interface SEOPages {
  home: {
    title: string
    heading: string
    subheading: string
    description: string
  }
  contact: {
    titleTemplate: string
    descriptionTemplate: string
    openGraphDescriptionTemplate: string
  }
}

export interface SEO {
  site: SEOSite
  pages: SEOPages
}

export const users: Users = usersData
export const seo: SEO = seoData

export function getUser(username: string): User | undefined {
  return users[username]
}

export function getAllUsernames(): string[] {
  return Object.keys(users)
}

export function formatSEOTemplate(template: string, user: User): string {
  return template
    .replace("{name}", user.name)
    .replace("{role}", user.role)
    .replace("{company}", user.company)
    .replace("{bio}", user.bio)
}
