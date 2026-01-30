import { MetadataRoute } from 'next'
import { getAllUsernames } from '@/data'
import seoData from '@/data/seo.json'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = seoData.site.url
  const usernames = getAllUsernames()

  const userPages = usernames.map((username) => ({
    url: `${baseUrl}/${username}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    ...userPages,
  ]
}
