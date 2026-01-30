"use client"

import Image from "next/image"
import Link from "next/link"
import { BlurFade } from "@/components/ui/blur-fade"
import { BorderBeam } from "@/components/ui/border-beam"
import { DotPattern } from "@/components/ui/dot-pattern"
import { cn } from "@/lib/utils"
import { users, seo, getAllUsernames } from "@/data"
import { ChevronRight } from "lucide-react"

export default function Home() {
  const usernames = getAllUsernames()

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden">
      {/* Dot Pattern Background */}
      <DotPattern
        className={cn(
          "[mask-image:radial-gradient(600px_circle_at_center,white,transparent)]",
          "absolute inset-0 h-full w-full fill-neutral-400/40"
        )}
      />

      <main className="relative z-10 flex flex-col items-center justify-start min-h-screen px-6 py-12">
        <div className="w-full max-w-md space-y-8">
          {/* Logo & Header */}
          <BlurFade delay={0.1} inView>
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="relative w-32 h-32">
                <Image
                  src="/assets/GYLDAN-LOGO.png"
                  alt={seo.site.name}
                  fill
                  className="object-contain"
                  priority
                />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  {seo.pages.home.heading}
                </h1>
                <p className="text-gray-600 mt-1">
                  {seo.pages.home.subheading}
                </p>
              </div>
            </div>
          </BlurFade>

          {/* Team Members List */}
          <div className="space-y-4">
            {usernames.map((username, index) => {
              const user = users[username]
              return (
                <BlurFade key={username} delay={0.2 + index * 0.1} inView>
                  <Link href={`/${username}`}>
                    <div className="relative bg-white rounded-xl p-4 shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all hover:scale-[1.02] cursor-pointer">
                      <BorderBeam
                        size={100}
                        duration={10}
                        colorFrom="#1a1a1a"
                        colorTo="#4a4a4a"
                      />
                      <div className="flex items-center gap-4">
                        <div className="relative w-14 h-14 rounded-full overflow-hidden flex-shrink-0 bg-gray-100">
                          <Image
                            src={user.avatarUrl}
                            alt={user.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1 text-left">
                          <h3 className="font-semibold text-gray-900">{user.name}</h3>
                          <p className="text-sm text-gray-600">{user.role}</p>
                          <p className="text-xs text-gray-500">{user.company}</p>
                        </div>
                        <ChevronRight className="w-5 h-5 text-gray-400" />
                      </div>
                    </div>
                  </Link>
                </BlurFade>
              )
            })}
          </div>

          {/* Footer */}
          <footer className="text-center pt-8 pb-4">
            <p className="text-xs text-gray-400">
              © {new Date().getFullYear()} {seo.site.author}
            </p>
          </footer>
        </div>
      </main>
    </div>
  )
}
