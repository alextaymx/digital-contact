"use client"

import Image from "next/image"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { BlurFade } from "@/components/ui/blur-fade"
import { BorderBeam } from "@/components/ui/border-beam"
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern"
import { AnimatedGradientText } from "@/components/ui/animated-gradient-text"
import { AnimatedShinyText } from "@/components/ui/animated-shiny-text"
import { User, seo } from "@/data"
import { 
  Mail, 
  Phone, 
  Globe, 
  Download, 
  ArrowLeft,
  ExternalLink 
} from "lucide-react"

interface UserProfileProps {
  user: User
  username: string
}

// JSON-LD Structured Data for Person
function PersonSchema({ user, username }: { user: User; username: string }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: user.name,
    jobTitle: user.role,
    worksFor: {
      "@type": "Organization",
      name: user.company,
    },
    email: user.contact.email,
    telephone: user.contact.phone,
    url: `${seo.site.url}/${username}`,
    image: user.avatarUrl,
    description: user.bio,
    sameAs: user.social.map((s) => s.href),
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  )
}

export function UserProfile({ user, username }: UserProfileProps) {
  return (
    <>
      <PersonSchema user={user} username={username} />
      <div className="relative min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden">
        {/* Animated Grid Pattern Background */}
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.1}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
            "absolute inset-0 h-full w-full skew-y-12"
          )}
        />

      <main className="relative z-10 flex flex-col items-center justify-start min-h-screen px-6 py-8">
        <div className="w-full max-w-md space-y-6">
          {/* Back Button */}
          <BlurFade delay={0.05} inView>
            <Link 
              href="/" 
              className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Team
            </Link>
          </BlurFade>

          {/* Profile Header */}
          <div className="flex flex-col items-center text-center space-y-4">
            <BlurFade delay={0.1} inView>
              <div className="relative w-28 h-28 rounded-full overflow-hidden ring-4 ring-white shadow-lg bg-gray-100">
                <Image
                  src={user.avatarUrl}
                  alt={user.name}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </BlurFade>

            <BlurFade delay={0.2} inView>
              <AnimatedGradientText 
                className="text-3xl font-bold"
                colorFrom="#1a1a1a"
                colorTo="#4a4a4a"
              >
                {user.name}
              </AnimatedGradientText>
            </BlurFade>

            <BlurFade delay={0.3} inView>
              <p className="text-lg text-gray-600 font-medium">{user.role}</p>
              <p className="text-sm text-gray-500">{user.company}</p>
            </BlurFade>

            <BlurFade delay={0.4} inView>
              <p className="text-gray-500 max-w-xs leading-relaxed text-sm">{user.bio}</p>
            </BlurFade>
          </div>

          {/* Contact Actions */}
          <div className="flex flex-col gap-3 w-full">
            <BlurFade delay={0.5} inView>
              <a 
                href={`mailto:${user.contact.email}`}
                className="group block"
              >
                <div className="relative flex items-center justify-center rounded-lg px-4 py-3 bg-white transition-all duration-300 hover:bg-neutral-50">
                  <span
                    className={cn(
                      "animate-gradient absolute inset-0 block h-full w-full rounded-[inherit] bg-gradient-to-r from-neutral-300/60 via-neutral-500/60 to-neutral-300/60 bg-[length:300%_100%] p-[1px]"
                    )}
                    style={{
                      WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                      WebkitMaskComposite: "destination-out",
                      mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                      maskComposite: "subtract",
                    }}
                  />
                  <Mail className="mr-2 w-4 h-4 text-neutral-600" />
                  <hr className="mx-2 h-4 w-px shrink-0 bg-neutral-300" />
                  <AnimatedGradientText className="text-sm font-medium" colorFrom="#404040" colorTo="#737373">
                    {user.contact.email}
                  </AnimatedGradientText>
                </div>
              </a>
            </BlurFade>

            <BlurFade delay={0.55} inView>
              <a 
                href={`tel:${user.contact.phone}`}
                className="group block"
              >
                <div className="relative flex items-center justify-center rounded-lg px-4 py-3 bg-white transition-all duration-300 hover:bg-neutral-50">
                  <span
                    className={cn(
                      "animate-gradient absolute inset-0 block h-full w-full rounded-[inherit] bg-gradient-to-r from-neutral-300/60 via-neutral-500/60 to-neutral-300/60 bg-[length:300%_100%] p-[1px]"
                    )}
                    style={{
                      WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                      WebkitMaskComposite: "destination-out",
                      mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                      maskComposite: "subtract",
                    }}
                  />
                  <Phone className="mr-2 w-4 h-4 text-neutral-600" />
                  <hr className="mx-2 h-4 w-px shrink-0 bg-neutral-300" />
                  <AnimatedGradientText className="text-sm font-medium" colorFrom="#404040" colorTo="#737373">
                    {user.contact.phone}
                  </AnimatedGradientText>
                </div>
              </a>
            </BlurFade>

            <BlurFade delay={0.6} inView>
              <a 
                href={user.contact.website}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <div className="relative flex items-center justify-center rounded-lg px-4 py-3 bg-white transition-all duration-300 hover:bg-neutral-50">
                  <span
                    className={cn(
                      "animate-gradient absolute inset-0 block h-full w-full rounded-[inherit] bg-gradient-to-r from-neutral-300/60 via-neutral-500/60 to-neutral-300/60 bg-[length:300%_100%] p-[1px]"
                    )}
                    style={{
                      WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                      WebkitMaskComposite: "destination-out",
                      mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                      maskComposite: "subtract",
                    }}
                  />
                  <Globe className="mr-2 w-4 h-4 text-neutral-600" />
                  <hr className="mx-2 h-4 w-px shrink-0 bg-neutral-300" />
                  <AnimatedGradientText className="text-sm font-medium" colorFrom="#404040" colorTo="#737373">
                    {user.contact.website.replace(/^https?:\/\//, '')}
                  </AnimatedGradientText>
                  <ExternalLink className="ml-2 w-3 h-3 text-neutral-500 transition-transform duration-300 ease-in-out group-hover:translate-x-0.5" />
                </div>
              </a>
            </BlurFade>
          </div>

          {/* Save Contact Button */}
          <BlurFade delay={0.65} inView>
            <a href={user.vcfUrl} download className="block w-full group">
              <div className="w-full py-3 px-4 bg-white border border-gray-200 hover:border-gray-300 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 flex items-center justify-center gap-2">
                <Download className="w-4 h-4 text-gray-600 group-hover:text-gray-900 transition-colors" />
                <AnimatedShinyText className="text-sm font-medium" shimmerWidth={80}>
                  Save Contact
                </AnimatedShinyText>
              </div>
            </a>
          </BlurFade>

          {/* Social Links */}
          {user.social.length > 0 && (
            <div className="space-y-3">
              <BlurFade delay={0.7} inView>
                <h3 className="text-sm font-medium text-gray-500 text-center">Connect</h3>
              </BlurFade>
              {user.social.map((social, index) => (
                <BlurFade key={social.label} delay={0.75 + index * 0.05} inView>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <div className="relative bg-white rounded-xl p-4 shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all hover:scale-[1.02]">
                      <BorderBeam
                        size={80}
                        duration={12}
                        colorFrom="#1a1a1a"
                        colorTo="#4a4a4a"
                      />
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-gray-900">{social.label}</p>
                          <p className="text-sm text-gray-500">{social.subtitle}</p>
                        </div>
                        <ExternalLink className="w-4 h-4 text-gray-400" />
                      </div>
                    </div>
                  </a>
                </BlurFade>
              ))}
            </div>
          )}

          {/* Company Logo */}
          <BlurFade delay={0.9} inView>
            <div className="flex justify-center pt-4">
              <Link href="/">
                <Image
                  src="/assets/GYLDAN-LOGO.png"
                  alt={seo.site.name}
                  width={80}
                  height={80}
                  className="opacity-60 hover:opacity-100 transition-opacity"
                />
              </Link>
            </div>
          </BlurFade>

          {/* Footer */}
          <footer className="text-center pt-4 pb-4">
            <p className="text-xs text-gray-400">
              © {new Date().getFullYear()} {seo.site.author}
            </p>
          </footer>
        </div>
      </main>
    </div>
    </>
  )
}
