import { Metadata } from "next"
import { notFound } from "next/navigation"
import { getUser, getAllUsernames, seo, formatSEOTemplate } from "@/data"
import { UserProfile } from "@/components/user-profile"

interface PageProps {
  params: Promise<{ username: string }>
}

export async function generateStaticParams() {
  return getAllUsernames().map((username) => ({
    username,
  }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { username } = await params
  const user = getUser(username)
  
  if (!user) {
    return {
      title: "User Not Found",
    }
  }

  const title = formatSEOTemplate(seo.pages.contact.titleTemplate, user)
  const description = formatSEOTemplate(seo.pages.contact.descriptionTemplate, user)
  const ogDescription = formatSEOTemplate(seo.pages.contact.openGraphDescriptionTemplate, user)

  return {
    title: `${title} | ${seo.site.name}`,
    description,
    keywords: [...seo.site.keywords, user.name, user.role, user.company],
    openGraph: {
      title: `${title} | ${seo.site.name}`,
      description: ogDescription,
      type: "profile",
      images: [user.avatarUrl],
    },
  }
}

export default async function UserPage({ params }: PageProps) {
  const { username } = await params
  const user = getUser(username)

  if (!user) {
    notFound()
  }

  return <UserProfile user={user} username={username} />
}
